import assert from "node:assert/strict";
import { test } from "node:test";
import { validateKnownCmsContent } from "../../src/validations/public-content.validation";
import {
  parseNewRouteContent,
  routeDefaults as defaults,
} from "../../src/validations/new-route-content";
import { normalizeEducationPhone } from "../../src/lib/education-phone";

test("education forms normalize mobile numbers for the existing enquiries API", () => {
  assert.equal(normalizeEducationPhone("9876543210"), "+919876543210");
  assert.equal(normalizeEducationPhone("+91 98765-43210"), "+919876543210");
  assert.equal(normalizeEducationPhone("98765wrong43210"), null);
});

test("all CMS routes can be installed from their publisher defaults", () => {
  for (const [slug, page] of Object.entries(defaults)) {
    assert.doesNotThrow(() =>
      validateKnownCmsContent("page", slug, page.content),
    );
  }
});

test("education pages reject unsafe media links and malformed video IDs", () => {
  const expert = structuredClone(defaults["expert-talks"].content);
  expert.expertVideos[0].yt = "bad/id";
  assert.throws(() => validateKnownCmsContent("page", "expert-talks", expert));
  const care = structuredClone(defaults["irillic-care"].content);
  care.hero.portalUrl = "javascript:alert(1)";
  assert.throws(() => validateKnownCmsContent("page", "irillic-care", care));
  const lymphedema = structuredClone(defaults["lymphedema-corner"].content);
  lymphedema.galleryItems[0].image = "//unapproved.example/image.jpg";
  assert.throws(() =>
    validateKnownCmsContent("page", "lymphedema-corner", lymphedema),
  );
});

test("CMS rejects unsafe new-page links and ambiguous hiring options", () => {
  const careers = structuredClone(defaults.careers.content);
  careers.openings.href = "javascript:alert(1)";
  assert.throws(() => validateKnownCmsContent("page", "careers", careers));
  const duplicate = structuredClone(defaults.careers.content);
  duplicate.teams.push(duplicate.teams[0]);
  assert.throws(() => validateKnownCmsContent("page", "careers", duplicate));
});

test("Careers supports older hero content and validates the openings destination", () => {
  const careers = structuredClone(defaults.careers.content);
  const { openingsUrl, ...hero } = careers.hero;
  assert.equal(
    parseNewRouteContent("careers", { ...careers, hero }).hero.openingsUrl,
    openingsUrl,
  );
  careers.hero.openingsUrl = "https://example.com/jobs";
  assert.equal(
    parseNewRouteContent("careers", careers).hero.openingsUrl,
    "https://example.com/jobs",
  );
  careers.hero.openingsUrl = "javascript:alert(1)";
  assert.throws(() => parseNewRouteContent("careers", careers));
});
