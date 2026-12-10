import { NextRequest, NextResponse } from "next/server";

function rejectRequest(
  message: string,
  status = 403
): NextResponse {
  return NextResponse.json(
    { success: false, message },
    {
      status,
      headers: { "Cache-Control": "no-store" },
    }
  );
}

export function requireSameOrigin(
  request: NextRequest
): NextResponse | null {
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  const suppliedOrigin = origin || referer;

  if (!suppliedOrigin) {
    return rejectRequest("Request origin is required.");
  }

  let trustedOrigin: string;

  const configuredOrigin = process.env.APP_ORIGIN;

  if (configuredOrigin) {
    try {
      const parsed = new URL(configuredOrigin);

      if (
        !["http:", "https:"].includes(parsed.protocol) ||
        parsed.username ||
        parsed.password ||
        parsed.pathname !== "/" ||
        parsed.search ||
        parsed.hash ||
        (process.env.NODE_ENV === "production" &&
          parsed.protocol !== "https:")
      ) {
        return rejectRequest("Invalid application origin.", 500);
      }

      trustedOrigin = parsed.origin;
    } catch {
      return rejectRequest("Invalid application origin.", 500);
    }
  } else if (process.env.NODE_ENV === "production") {
    return rejectRequest("Application origin is not configured.", 500);
  } else {
    trustedOrigin = request.nextUrl.origin;
  }

  try {
    const parsedSuppliedOrigin = new URL(suppliedOrigin);

    if (
      !["http:", "https:"].includes(parsedSuppliedOrigin.protocol) ||
      parsedSuppliedOrigin.origin !== trustedOrigin
    ) {
      return rejectRequest("Cross-origin request blocked.");
    }
  } catch {
    return rejectRequest("Invalid request origin.");
  }

  return null;
}
