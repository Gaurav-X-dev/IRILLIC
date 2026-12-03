import assert from "node:assert/strict";
import { test } from "node:test";
import defaults from "../../src/db/new-route-defaults.json";
import { validateKnownCmsContent } from "../../src/validations/public-content.validation";

test("all five new CMS pages can be installed from publisher defaults", () => {
  for (const [slug, page] of Object.entries(defaults)) {
    assert.doesNotThrow(() =>
      validateKnownCmsContent("page", slug, page.content),
    );
  }
});

test("CMS rejects unsafe new-page links and ambiguous hiring options", () => {
  const careers = structuredClone(defaults.careers.content);
  careers.openings.href = "javascript:alert(1)";
  assert.throws(() => validateKnownCmsContent("page", "careers", careers));
  const duplicate = structuredClone(defaults.careers.content);
  duplicate.teams.push(duplicate.teams[0]);
  assert.throws(() => validateKnownCmsContent("page", "careers", duplicate));
});
