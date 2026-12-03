import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { VisualEditor } from "../../src/components/admin/page-builder";
import defaults from "../../src/db/new-route-defaults.json";
import { parseNewRouteContent } from "../../src/validations/new-route-content";

test("the editor offers the library for existing video fields and new video resources", () => {
  for (const value of [
    { video: "" },
    { vimeoId: "1028309106" },
    { type: "video", file: "" },
  ]) {
    const html = renderToStaticMarkup(
      createElement(VisualEditor, { value, onChange: () => {} }),
    );
    assert.match(html, /Choose video from Media Library/);
  }
});

test("Career film accepts an uploaded video and older film content remains valid", () => {
  const content = structuredClone(defaults.careers.content);
  const { video: _previous, ...legacyFilm } = content.film;
  assert.equal(
    parseNewRouteContent("careers", { ...content, film: legacyFilm }).film
      .video,
    "",
  );
  content.film.video = "/uploads/videos/film.mp4";
  assert.equal(
    parseNewRouteContent("careers", content).film.video,
    content.film.video,
  );
  content.film.video = "javascript:alert(1)";
  assert.throws(() => parseNewRouteContent("careers", content));
});
