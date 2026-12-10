
import type { NextRequest } from "next/server";

export const SMALL_JSON_LIMIT = 8 * 1024;
export const PLAYLIST_JSON_LIMIT = 128 * 1024;

type JsonBodyResult =
  | { success: true; data: unknown }
  | {
      success: false;
      status: 400 | 413 | 415;
      message: string;
    };

export async function readJsonBody(
  request: NextRequest,
  maxBytes: number = SMALL_JSON_LIMIT
): Promise<JsonBodyResult> {
  const contentType = request.headers.get("content-type");

  if (!contentType || !/^application\/json(?:\s*;|$)/i.test(contentType)) {
    return {
      success: false,
      status: 415,
      message: "Content-Type must be application/json.",
    };
  }

  const contentLength = request.headers.get("content-length");

  if (contentLength !== null) {
    const declaredLength = Number(contentLength);

    if (!Number.isSafeInteger(declaredLength) || declaredLength < 0) {
      return {
        success: false,
        status: 400,
        message: "Invalid Content-Length header.",
      };
    }

    if (declaredLength > maxBytes) {
      return {
        success: false,
        status: 413,
        message: "Request body is too large.",
      };
    }
  }

  if (!request.body) {
    return {
      success: false,
      status: 400,
      message: "Request body is required.",
    };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      totalBytes += value.byteLength;

      if (totalBytes > maxBytes) {
        try {
          await reader.cancel();
        } catch {
          // Preserve the intended 413 response.
        }

        return {
          success: false,
          status: 413,
          message: "Request body is too large.",
        };
      }

      chunks.push(value);
    }
  } catch {
    return {
      success: false,
      status: 400,
      message: "Unable to read request body.",
    };
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;

  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    const data: unknown = JSON.parse(text);

    return { success: true, data };
  } catch {
    return {
      success: false,
      status: 400,
      message: "Invalid JSON request body.",
    };
  }
}
