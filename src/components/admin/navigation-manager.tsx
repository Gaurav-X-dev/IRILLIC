"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import type { MegaSection, NavLink } from "@/types/site.types";
import { Req } from "@/components/admin/ui";
import { useConfirm } from "@/components/admin/confirm";
import { isSafePublicUrl } from "@/lib/safe-url";

export function NavigationManager({
  sectionId,
  initialMenus,
}: {
  sectionId: string;
  initialMenus: MegaSection[];
}) {
  const [menus, setMenus] = useState(initialMenus),
    [selected, setSelected] = useState(0),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState("");
  const menu = menus[selected];
  const confirm = useConfirm();
  const update = (patch: Partial<MegaSection>) =>
    setMenus((all) =>
      all.map((item, i) => (i === selected ? { ...item, ...patch } : item)),
    );
  const column = (i: 0 | 1, patch: Partial<MegaSection["columns"][number]>) => {
    const columns = [...menu.columns] as MegaSection["columns"];
    columns[i] = { ...columns[i], ...patch };
    update({ columns });
  };
  const link = (c: 0 | 1, i: number, patch: Partial<NavLink>) =>
    column(c, {
      links: menu.columns[c].links.map((item, x) =>
        x === i ? { ...item, ...patch } : item,
      ),
    });
  function move(direction: -1 | 1) {
    const target = selected + direction;
    if (target < 0 || target >= menus.length) return;
    const copy = [...menus];
    [copy[selected], copy[target]] = [copy[target], copy[selected]];
    setMenus(copy);
    setSelected(target);
  }

  function addTab() {
    let number = menus.length + 1;
    while (menus.some((item) => item.key === `tab-${number}`)) number += 1;
    setMenus([
      ...menus,
      {
        key: `tab-${number}`,
        label: "",
        mode: "link",
        heading: "",
        intro: "",
        cta: { label: "", href: "" },
        columns: [
          { title: "", links: [] },
          { title: "", links: [] },
        ],
        feature: { image: "", href: "", label: "", title: "", cta: "" },
        downloadsLabel: "",
        match: [],
      },
    ]);
    setSelected(menus.length);
    setNotice("");
  }

  async function deleteTab() {
    if (!menu || busy) return;
    const label = menu.label.trim() || "Untitled tab";
    const confirmed = await confirm({
      title: `Delete “${label}” from the header?`,
      message:
        "Save navigation to apply the removal. The linked page and its content will stay available.",
      confirmLabel: "Delete tab",
      tone: "danger",
    });
    if (!confirmed) return;

    setMenus(menus.filter((_, index) => index !== selected));
    setSelected(Math.max(0, Math.min(selected, menus.length - 2)));
    setNotice(`“${label}” removed from the draft. Save navigation to apply.`);
  }
  /**
   * The asterisks in this builder promise the tab cannot be saved half
   * finished, so the empty one is named before the request is made — the
   * server would otherwise accept a blank label and hide the tab on the site.
   */
  function missingRequired(): string | null {
    const keys = new Set<string>();
    for (const [index, item] of menus.entries()) {
      const where = `tab ${index + 1}`;
      if (!item.label.trim()) return `Tab label is required on ${where}.`;
      if (!item.key.trim()) return `Unique key is required on ${where}.`;
      if (keys.has(item.key)) return `Unique key is already used on ${where}.`;
      keys.add(item.key);
      if (item.mode === "link") {
        const href = item.cta.href.trim();
        if (!isSafePublicUrl(href) || !/^(\/|https?:\/\/)/i.test(href))
          return `Enter a page path or HTTP(S) destination on ${where}.`;
        continue;
      }
      if (!item.heading.trim()) return `Heading is required on ${where}.`;
      if (!item.cta.label.trim())
        return `Button label is required on ${where}.`;
      if (!isSafePublicUrl(item.cta.href))
        return `Enter a valid button URL on ${where}.`;
      for (const [c, col] of item.columns.entries()) {
        if (col.links.length && !col.title.trim())
          return `Column heading is required on column ${c + 1} of ${where}.`;
        for (const [l, navLink] of col.links.entries()) {
          if (!navLink.label.trim())
            return `Label is required on link ${l + 1} of column ${c + 1}, ${where}.`;
          if (!isSafePublicUrl(navLink.href))
            return `Enter a valid URL for link ${l + 1} of column ${c + 1}, ${where}.`;
        }
      }
      if (!item.feature.title.trim())
        return `Featured card title is required on ${where}.`;
      if (!isSafePublicUrl(item.feature.href))
        return `Enter a valid featured card URL on ${where}.`;
    }
    return null;
  }

  async function save() {
    const problem = missingRequired();
    if (problem) return setNotice(problem);
    setBusy(true);
    setNotice("");
    try {
      const response = await fetch(`/api/admin/sections/${sectionId}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ data: menus }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Save failed");
      setNotice("Navigation saved. Frontend navbar is updated.");
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Save failed");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="overflow-hidden rounded-2xl bg-ad-surface shadow-ad-sm ring-1 ring-ad-line">
      <header className="flex flex-col gap-4 border-b border-ad-hairline bg-ad-sunken px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.2em] text-cyan-300">
            Live website header
          </p>
          <h2 className="mt-1 text-[15px] font-semibold text-ad-ink">
            Navbar &amp; mega-menu builder
          </h2>
          <p className="mt-1 text-xs text-ad-faint">
            Same order and content as the frontend.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={addTab}
            disabled={busy}
            className="inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold text-ad-accent ring-1 ring-ad-line hover:bg-ad-accent-soft disabled:opacity-50"
          >
            <Plus size={14} aria-hidden="true" /> Add tab
          </button>
          <Link
            href="/"
            target="_blank"
            className="inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold text-ad-muted ring-1 ring-ad-line transition-colors hover:text-ad-accent hover:ring-ad-accent/60"
          >
            Preview <ExternalLink size={13} aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={save}
            disabled={busy}
            className={`inline-flex h-10 items-center gap-2 rounded-xl px-5 text-xs font-bold text-white transition-colors disabled:opacity-50 ${busy ? "is-busy bg-ad-accent" : "bg-ad-accent hover:brightness-110"}`}
          >
            <Save size={14} aria-hidden="true" />
            {busy ? "Saving…" : "Save navigation"}
          </button>
        </div>
      </header>
      {notice && (
        <p
          role="status"
          className="border-b border-ad-hairline px-5 py-3 text-xs text-ad-ink"
        >
          {notice}
        </p>
      )}
      <div className="grid min-h-0 lg:min-h-[650px] lg:grid-cols-[270px_1fr]">
        <aside className="border-b border-ad-line bg-ad-sunken p-4 lg:border-b-0 lg:border-r">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-ad-accent">
                Navbar tabs
              </p>
              <p className="text-[10px] text-ad-faint">{menus.length} tabs</p>
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-2 lg:overflow-visible lg:pb-0">
            {menus.map((item, i) => (
              <button
                key={`${item.key}-${i}`}
                type="button"
                disabled={busy}
                onClick={() => setSelected(i)}
                className={`w-44 shrink-0 rounded-xl border p-3 text-left lg:w-full ${i === selected ? "border-ad-accent bg-ad-surface shadow-ad-sm" : "border-transparent hover:bg-ad-surface"}`}
              >
                <b className="block text-xs text-slate-800">
                  {item.label || "Untitled"}
                </b>
                <small className="text-[9px] text-ad-faint">{item.key}</small>
              </button>
            ))}
          </div>
          <p className="mt-5 rounded-xl bg-blue-50 p-3 text-[10px] leading-5 text-blue-800">
            Use an existing page URL, such as <b>/careers</b>, to link a new
            tab.
          </p>
        </aside>
        <main className="p-4 sm:p-6">
          {menu ? (
            <fieldset disabled={busy} className="min-w-0 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-red-600">
                    Editing tab {selected + 1}
                  </p>
                  <h3 className="text-xl font-semibold">
                    {menu.label || "New tab"}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={deleteTab}
                    className="inline-flex h-9 items-center gap-2 rounded-lg px-3 text-xs font-semibold text-red-600 ring-1 ring-red-200 hover:bg-red-50 disabled:opacity-50"
                  >
                    <Trash2 size={14} aria-hidden="true" /> Delete tab
                  </button>
                  <Btn disabled={selected === 0} onClick={() => move(-1)}>
                    <ArrowUp size={15} />
                  </Btn>
                  <Btn
                    disabled={selected === menus.length - 1}
                    onClick={() => move(1)}
                  >
                    <ArrowDown size={15} />
                  </Btn>
                </div>
              </div>
              <Box
                title="Navbar tab"
                help="Name and destination shown in the top header."
              >
                <Grid>
                  <Field
                    label="Tab label"
                    required
                    value={menu.label}
                    set={(label) => update({ label })}
                  />
                  <Field
                    label="Unique key"
                    required
                    value={menu.key}
                    set={(key) => update({ key: slug(key) })}
                  />
                  <label>
                    <span className="mb-1.5 block text-[11px] font-semibold text-ad-muted">
                      Tab type
                    </span>
                    <select
                      value={menu.mode ?? "mega"}
                      onChange={(event) =>
                        update({
                          mode: event.target.value === "link" ? "link" : "mega",
                        })
                      }
                      className="h-10 w-full rounded-lg px-3 text-xs ring-1 ring-ad-line outline-none focus:border-ad-accent"
                    >
                      <option value="link">Direct link</option>
                      <option value="mega">Mega menu</option>
                    </select>
                  </label>
                  {menu.mode === "link" ? (
                    <Field
                      label="Destination URL"
                      required
                      value={menu.cta.href}
                      set={(href) => update({ cta: { ...menu.cta, href } })}
                      placeholder="/careers"
                    />
                  ) : (
                    <>
                      <Field
                        label="Active page route"
                        value={menu.match[0] ?? ""}
                        set={(v) =>
                          update({
                            match: v
                              ? [v, ...menu.match.slice(1)]
                              : menu.match.slice(1),
                          })
                        }
                        placeholder="/technologies"
                      />
                      <Field
                        label="Download strip label"
                        value={menu.downloadsLabel}
                        set={(downloadsLabel) => update({ downloadsLabel })}
                      />
                    </>
                  )}
                </Grid>
              </Box>
              {menu.mode !== "link" && (
                <>
                  <Box
                    title="Dropdown introduction"
                    help="Large left block visible when the tab opens."
                  >
                    <Field
                      label="Heading"
                      required
                      value={menu.heading}
                      set={(heading) => update({ heading })}
                    />
                    <Area
                      label="Description"
                      value={menu.intro}
                      set={(intro) => update({ intro })}
                    />
                    <Grid>
                      <Field
                        label="Button label"
                        required
                        value={menu.cta.label}
                        set={(label) => update({ cta: { ...menu.cta, label } })}
                      />
                      <Field
                        label="Button URL"
                        required
                        value={menu.cta.href}
                        set={(href) => update({ cta: { ...menu.cta, href } })}
                      />
                    </Grid>
                  </Box>
                  <div className="grid gap-5 xl:grid-cols-2">
                    {menu.columns.map((col, c) => (
                      <Box
                        key={c}
                        title={`Dropdown column ${c + 1}`}
                        help="Links shown in this column."
                      >
                        <Field
                          label="Column heading"
                          required
                          value={col.title}
                          set={(title) => column(c as 0 | 1, { title })}
                        />
                        {col.links.map((ln, i) => (
                          <div
                            key={i}
                            className="grid gap-2 rounded-xl bg-ad-sunken p-3 sm:grid-cols-[1fr_1fr_auto]"
                          >
                            <Field
                              label="Label"
                              required
                              value={ln.label}
                              set={(label) => link(c as 0 | 1, i, { label })}
                            />
                            <Field
                              label="URL"
                              required
                              value={ln.href}
                              set={(href) => link(c as 0 | 1, i, { href })}
                            />
                            <button
                              onClick={() =>
                                column(c as 0 | 1, {
                                  links: col.links.filter((_, x) => x !== i),
                                })
                              }
                              className="mt-5 h-10 rounded-lg border border-red-200 px-3 text-red-600"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={() =>
                            column(c as 0 | 1, {
                              links: [
                                ...col.links,
                                { label: "New link", href: "/" },
                              ],
                            })
                          }
                          className="inline-flex items-center gap-2 rounded-lg border border-dashed border-cyan-300 px-3 py-2 text-xs font-semibold text-ad-accent"
                        >
                          <Plus size={14} />
                          Add link
                        </button>
                      </Box>
                    ))}
                  </div>
                  <Box
                    title="Featured card"
                    help="Image card on the right side of the mega menu."
                  >
                    <Grid>
                      <Field
                        label="Small label"
                        value={menu.feature.label}
                        set={(label) =>
                          update({ feature: { ...menu.feature, label } })
                        }
                      />
                      <Field
                        label="Title"
                        required
                        value={menu.feature.title}
                        set={(title) =>
                          update({ feature: { ...menu.feature, title } })
                        }
                      />
                      <Field
                        label="Image path"
                        value={menu.feature.image}
                        set={(image) =>
                          update({ feature: { ...menu.feature, image } })
                        }
                      />
                      <Field
                        label="Destination URL"
                        required
                        value={menu.feature.href}
                        set={(href) =>
                          update({ feature: { ...menu.feature, href } })
                        }
                      />
                      <Field
                        label="Link text"
                        value={menu.feature.cta}
                        set={(cta) =>
                          update({ feature: { ...menu.feature, cta } })
                        }
                      />
                    </Grid>
                  </Box>
                </>
              )}
              <div className="flex items-center justify-between border-t pt-5">
                <p className="text-xs text-ad-muted">
                  Fields marked * are required.
                </p>
                <button
                  onClick={save}
                  disabled={busy}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-ad-accent px-5 text-xs font-bold text-white transition-colors hover:brightness-110 disabled:opacity-50"
                >
                  <Save size={14} aria-hidden="true" />
                  Save navigation
                </button>
              </div>
            </fieldset>
          ) : (
            <p className="py-20 text-center text-sm text-ad-faint">
              Add your first navbar tab.
            </p>
          )}
        </main>
      </div>
    </div>
  );
}
function Box({
  title,
  help,
  children,
}: {
  title: string;
  help: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4 rounded-2xl ring-1 ring-ad-line p-5">
      <div>
        <h4 className="text-sm font-semibold">{title}</h4>
        <p className="text-[10px] text-ad-faint">{help}</p>
      </div>
      {children}
    </section>
  );
}
function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}
function Field({
  label,
  value,
  set,
  placeholder,
  required,
}: {
  label: string;
  value: string;
  set: (v: string) => void;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label>
      <span className="mb-1.5 block text-[11px] font-semibold text-ad-muted">
        {label} {required ? <Req /> : null}
      </span>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => set(e.target.value)}
        className="h-10 w-full rounded-lg ring-1 ring-ad-line px-3 text-xs outline-none focus:border-ad-accent"
      />
    </label>
  );
}
function Area({
  label,
  value,
  set,
}: {
  label: string;
  value: string;
  set: (v: string) => void;
}) {
  return (
    <label>
      <span className="mb-1.5 block text-[11px] font-semibold text-ad-muted">
        {label}
      </span>
      <textarea
        rows={3}
        value={value}
        onChange={(e) => set(e.target.value)}
        className="w-full rounded-lg ring-1 ring-ad-line p-3 text-xs outline-none focus:border-ad-accent"
      />
    </label>
  );
}
function Btn({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="grid h-9 w-9 place-items-center rounded-lg text-ad-muted ring-1 ring-ad-line transition-colors hover:bg-ad-sunken disabled:opacity-30"
    >
      {children}
    </button>
  );
}
function slug(v: string) {
  return v
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
