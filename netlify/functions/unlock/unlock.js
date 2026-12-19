// Выдаёт контент гайдов по ключу. Контент лежит здесь, а не на сайте, чтобы его нельзя было скачать без ключа.
const ALL = require("./guides.json");
const IDS = Object.keys(ALL.ru.guides);

// shortcut: настоящей проверки ключей пока нет (платёжный сервис не выбран). Сюда встанет запрос к API сервиса
// (например, Lemon Squeezy /v1/licenses/validate), который вернёт купленный товар. До этого работают только тестовые
// ключи TEST-ALL и TEST-01…TEST-07 — и только на localhost и черновиках Netlify (адрес с «--»), не на основном сайте.
async function productsForKey(key, host) {
  const testHost = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) || host.includes("--");
  if (testHost && key === "TEST-ALL") return IDS;
  const m = testHost && /^TEST-(0[1-7])$/.exec(key);
  if (m) return ["guide-" + m[1]];
  return [];
}

exports.handler = async (event) => {
  const json = (code, body) => ({ statusCode: code, headers: { "content-type": "application/json", "cache-control": "no-store" }, body: JSON.stringify(body) });
  if (event.httpMethod !== "POST") return json(405, { error: "method" });
  let key = "";
  try { key = String(JSON.parse(event.body || "{}").key || "").trim().toUpperCase(); } catch { return json(400, { error: "bad_request" }); }
  if (!key || key.length > 100) return json(400, { error: "bad_request" });
  const ids = await productsForKey(key, String(event.headers.host || ""));
  if (!ids.length) return json(404, { error: "not_found" });
  const data = {};
  for (const [lang, d] of Object.entries(ALL)) data[lang] = { common: d.common, guides: Object.fromEntries(ids.map((id) => [id, d.guides[id]])) };
  return json(200, { guides: ids, data });
};
