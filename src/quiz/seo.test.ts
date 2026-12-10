import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";
import worker from "../index.ts";

const mockEnv = {
  ASSETS: {
    fetch: async () => new Response("Not found", { status: 404 }),
  },
} as never;

describe("quiz & llms.txt SEO remediation", () => {
  it("renders /quiz with semantic h1, nav, and >= 200 visible words", async () => {
    const res = await worker.fetch(new Request("https://hcgamerlife.org/quiz"), mockEnv);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /<h1[\s>]/i);
    assert.match(html, /<nav[\s>]/i);

    const visibleText = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const words = visibleText.split(/\s+/).filter(Boolean);
    assert.ok(words.length >= 200, `Expected >= 200 words on /quiz, got ${words.length}`);
  });

  it("serves /llms.txt as plain text matching public/llms.txt", async () => {
    const expected = await readFile(new URL("../../public/llms.txt", import.meta.url), "utf8");
    const res = await worker.fetch(new Request("https://hcgamerlife.org/llms.txt"), mockEnv);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") ?? "", /^text\/plain/i);
    assert.equal(await res.text(), expected);
  });
});
