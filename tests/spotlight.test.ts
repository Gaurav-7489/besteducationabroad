import assert from "node:assert/strict";
import { test } from "node:test";
import { defaultSpotlight, parseSpotlight } from "../lib/spotlight/content";

test("spotlight: valid content passes, bad content is refused", () => {
  assert.ok(!("error" in parseSpotlight(defaultSpotlight)), "default is valid");
  assert.ok("error" in parseSpotlight({ ...defaultSpotlight, country: "Atlantis" }));
  assert.ok("error" in parseSpotlight({ ...defaultSpotlight, poster: "javascript:alert(1)" }));
});
