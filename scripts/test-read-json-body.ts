import assert from "node:assert/strict";
import { NextRequest } from "next/server";
import {
  readJsonBody,
  SMALL_JSON_LIMIT,
} from "../lib/api/readJsonBody";

function makeRequest(
  body: string,
  contentType = "application/json",
  extraHeaders: Record<string, string> = {}
) {
  return new NextRequest("http://localhost/api/test", {
    method: "POST",
    headers: {
      "content-type": contentType,
      ...extraHeaders,
    },
    body,
  });
}

async function runTests() {
  let passed = 0;

  const test = async (name: string, callback: () => Promise<void>) => {
    await callback();
    passed++;
    console.log(`PASS: ${name}`);
  };

  await test("Valid JSON is accepted", async () => {
    const request = makeRequest('{"ok":true}');
    const result = await readJsonBody(request);

    assert.equal(result.success, true);

    if (result.success) {
      assert.deepEqual(result.data, { ok: true });
    }
  });

  await test("Malformed JSON returns 400", async () => {
    const request = makeRequest("{invalid}");
    const result = await readJsonBody(request);

    assert.equal(result.success, false);

    if (!result.success) {
      assert.equal(result.status, 400);
    }
  });

  await test("Wrong Content-Type returns 415", async () => {
    const request = makeRequest('{"ok":true}', "text/plain");
    const result = await readJsonBody(request);

    assert.equal(result.success, false);

    if (!result.success) {
      assert.equal(result.status, 415);
    }
  });

  await test("Oversized declared body returns 413", async () => {
    const request = makeRequest("{}", "application/json", {
      "content-length": String(SMALL_JSON_LIMIT + 1),
    });

    const result = await readJsonBody(request);

    assert.equal(result.success, false);

    if (!result.success) {
      assert.equal(result.status, 413);
    }
  });

  await test("Oversized actual body returns 413", async () => {
    const request = makeRequest(
      "x".repeat(SMALL_JSON_LIMIT + 1)
    );

    const result = await readJsonBody(request);

    assert.equal(result.success, false);

    if (!result.success) {
      assert.equal(result.status, 413);
    }
  });

  console.log(`\n${passed}/5 request-body tests passed.`);
}

runTests().catch((error) => {
  console.error("Request-body tests failed:", error);
  process.exitCode = 1;
});
