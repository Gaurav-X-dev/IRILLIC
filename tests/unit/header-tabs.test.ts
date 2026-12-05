import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NavigationManager } from "../../src/components/admin/navigation-manager";
import { MEGA_MENU } from "../../src/config/navigation";
import { headerTabsSchema } from "../../src/validations/public-content.validation";

const careers = {
  key: "careers",
  label: "Careers",
  mode: "link",
  cta: { label: "", href: "/careers" },
  heading: "",
  intro: "",
  columns: [
    { title: "", links: [] },
    { title: "", links: [] },
  ],
  feature: { title: "", image: "", href: "", label: "", cta: "" },
  downloadsLabel: "",
  match: [],
} as const;

test("the navigation editor exposes Add tab even when the list is empty", () => {
  const markup = renderToStaticMarkup(
    createElement(NavigationManager, { sectionId: "test", initialMenus: [] }),
  );
  assert.match(markup, /Add tab/);
});

test("a direct link can be saved alongside existing mega menus", () => {
  const tabs = headerTabsSchema.parse([...MEGA_MENU, careers]);
  assert.equal(tabs[0].mode, undefined);
  assert.equal(tabs.at(-1)?.mode, "link");
  assert.equal(tabs.at(-1)?.cta.href, "/careers");
});

test("the editor exposes Delete tab and can save after deleting the final tab", () => {
  const markup = renderToStaticMarkup(
    createElement(NavigationManager, {
      sectionId: "test",
      initialMenus: MEGA_MENU,
    }),
  );
  assert.match(markup, /Delete tab/);
  assert.deepEqual(headerTabsSchema.parse([]), []);
});

test("mega menus reject unsafe feature links and unlabeled dropdown items", () => {
  const [menu] = structuredClone(MEGA_MENU);
  const unsafe = {
    ...menu,
    feature: { ...menu.feature, href: "javascript:alert(1)" },
  };
  assert.equal(headerTabsSchema.safeParse([unsafe]).success, false);
  menu.columns[0].links[0].label = " ";
  assert.equal(headerTabsSchema.safeParse([menu]).success, false);
});

test("direct tabs reject missing labels, duplicate keys, and unsafe destinations", () => {
  assert.equal(
    headerTabsSchema.safeParse([{ ...careers, label: "" }]).success,
    false,
  );
  assert.equal(headerTabsSchema.safeParse([careers, careers]).success, false);
  for (const href of [
    "",
    "javascript:alert(1)",
    "//example.org",
    "/\\example.org",
    "#company",
  ]) {
    assert.equal(
      headerTabsSchema.safeParse([{ ...careers, cta: { label: "", href } }])
        .success,
      false,
      href,
    );
  }
});
