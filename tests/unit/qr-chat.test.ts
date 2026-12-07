import assert from "node:assert/strict";
import { test } from "node:test";
import defaults from "../../src/db/qr-chat-defaults.json";
import { parseNewRouteContent } from "../../src/validations/new-route-content";
import { salesIqChatWindow } from "../../src/lib/salesiq-widget";

test("QR Chat defaults validate and WhatsApp works when SalesIQ is disabled", () => {
  const content = structuredClone(defaults["qr-chat"].content);
  assert.equal(
    parseNewRouteContent("qr-chat", content).hero.title,
    "Chat with IRILLIC",
  );
  content.liveChat.widgetCode = "";
  assert.equal(
    parseNewRouteContent("qr-chat", content).whatsapp.whatsappNumber,
    "+919900086946",
  );
  content.liveChat.autoOpen = true;
  assert.throws(
    () => parseNewRouteContent("qr-chat", content),
    /before enabling automatic opening/,
  );
});

test("QR Chat rejects executable widget values, invalid WhatsApp numbers and duplicate topics", () => {
  const content = defaults["qr-chat"].content;
  for (const invalid of [
    {
      ...content,
      liveChat: {
        ...content.liveChat,
        widgetCode: "https://example.test/widget",
      },
    },
    {
      ...content,
      whatsapp: { ...content.whatsapp, whatsappNumber: "tel:+919900086946" },
    },
    { ...content, chatTopics: ["Conferences", " conferences "] },
  ])
    assert.throws(() => parseNewRouteContent("qr-chat", invalid));
});

test("chat controls use the current SalesIQ window API with legacy fallback", () => {
  const current = { visible() {} };
  const legacy = { visible() {} };
  assert.equal(
    salesIqChatWindow({ chatwindow: current, floatwindow: legacy }),
    current,
  );
  assert.equal(
    salesIqChatWindow({ chatwindow: {}, floatwindow: legacy }),
    legacy,
  );
});
