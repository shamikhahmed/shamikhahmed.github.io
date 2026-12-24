// icon-color: pink; icon-glyph: paw;
// Poofie, right now. The same day as in his app. Nothing to change in here.
const HOST = "https://shamikhahmed.github.io/poofie-hours/", APP = "https://shamikhahmed.github.io/deepoofie-play/";
// [from minute, picture, what he is doing, when he has moved, one more line, what comes next]
const DAY = [
  [0, "sleep", "Asleep, on your foot", "Oh. Hello. Is it morning?", "Your foot is his now. He is very warm.", "sleepies"],
  [300, "wakey", "Wakey wakey", "Good morning, you", "Beeg stretch. The front half first, then the back.", "wakey wakey"],
  [480, "brekkie", "Brekkie, taken seriously", "Num num. Thank you.", "Fishy. He checked it with one whisker.", "brekkie"],
  [600, "elastic", "He found the lastic", "Boing", "He has it in his teeth. You have the other end.", "the lastic"],
  [690, "box", "He is in the box", "Still in the box", "It came with a free bed. He chose the box.", "the box"],
  [780, "chair", "Your chair is his now", "A smol nap", "You can have the edge. He is very fair.", "your chair"],
  [900, "garden", "There is a bee", "The bee says hello", "He is not chasing it. He is only walking behind it.", "the garden"],
  [1020, "tv", "Bug in the TV!", "He says he got it", "He has looked behind it twice. No bug.", "the TV case"],
  [1110, "roof", "Watching the kites", "Purr", "One day he will catch one. Not today.", "the roof"],
  [1200, "lap", "Lap o’clock", "Purrrrr", "Nobody is allowed to move now.", "your lap"],
  [1290, "story", "One more page?", "He missed the end", "He likes the parts with fishy in them.", "a story"],
  [1365, "bed", "Sleepies", "Night night", "He has checked the door, the window and you.", "sleepies"],
];
const SPECIAL = {
  birthday: ["birthday", "Happy birthday!", "Hooray!", "He was told it is your cake. He is thinking about it."],
  eid: ["eid", "Eid mubarak!", "Eid mubarak, from him too", "There is sheer khurma. He checked for fishy."],
  azadi: ["azadi", "Azadi mubarak!", "He salutes", "He is wearing the green very well."],
  newyear: ["newyear", "Happy new year!", "Hooray!", "A whole new year of naps."],
};

const now = new Date(), min = now.getHours() * 60 + now.getMinutes(), key = (now.getMonth() + 1) + "-" + now.getDate();
let k = 0; DAY.forEach((d, i) => { if (min >= d[0]) k = i; });
let hijri = [0, 0]; try { const p = {}; for (const x of new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { month: "numeric", day: "numeric" }).formatToParts(now)) p[x.type] = +x.value; hijri = [p.month, p.day]; } catch (e) {}
const day = { "9-24": "birthday", "8-14": "azadi", "1-1": "newyear" }[key] || ((hijri[0] === 10 && hijri[1] <= 3) || (hijri[0] === 12 && hijri[1] >= 10 && hijri[1] <= 12) ? "eid" : null);
const s = day && min >= 480 && min < 1200 ? SPECIAL[day] : DAY[k].slice(1, 5);
// he moves a bit every twenty minutes
const moved = Math.floor(min / 20) % 3 === 2, words = s[moved ? 2 : 1], next = DAY[(k + 1) % DAY.length];
const fam = config.widgetFamily || "large", w = new ListWidget(); w.url = APP;
const soon = new Date(now); soon.setMinutes(Math.floor(now.getMinutes() / 20) * 20 + 20, 5, 0); w.refreshAfterDate = soon;
const time = (m) => { const d = new Date(now); d.setHours(Math.floor(m / 60), m % 60, 0, 0); const f = new DateFormatter(); f.useNoDateStyle(); f.useShortTimeStyle(); return f.string(d); };
if (fam.startsWith("accessory")) {
  if (fam === "accessoryCircular") { const i = w.addImage(SFSymbol.named("pawprint.fill").image); i.imageSize = new Size(30, 30); i.centerAlignImage(); }
  else if (fam === "accessoryInline") w.addText(s[1]);
  else { const a = w.addText("Poofie"); a.font = Font.semiboldSystemFont(15); const b = w.addText(s[1]); b.font = Font.systemFont(14); b.lineLimit = 2; b.minimumScaleFactor = 0.8; }
} else {
  const shape = fam === "medium" || fam === "extraLarge" ? "w" : "s", name = s[0] + "-" + (moved ? "b" : "a") + shape + ".jpg", fm = FileManager.local(), dir = fm.joinPath(fm.documentsDirectory(), "poofie2"), file = fm.joinPath(dir, name);
  if (!fm.fileExists(dir)) fm.createDirectory(dir);
  let img = null; try { if (!fm.fileExists(file)) { const r = new Request(HOST + name); r.timeoutInterval = 15; const got = await r.loadImage(); if (r.response && r.response.statusCode === 200) fm.writeImage(file, got); } img = fm.readImage(file); } catch (e) {}
  if (img) { const W = img.size.width, H = img.size.height, c = new DrawContext(); c.size = img.size; c.respectScreenScale = false; c.opaque = true; c.drawImageInRect(img, new Rect(0, 0, W, H)); const n = 30; for (let i = 0; i < n; i++) { const a = i / (n - 1); if (shape === "w") { c.setFillColor(new Color("#3A1238", 0.86 * (1 - Math.pow(a, 1.6)))); c.fillRect(new Rect(W * 0.62 * i / n, 0, W * 0.62 / n + 0.5, H)); } else { const top = fam === "small" ? 0.52 : 0.58; c.setFillColor(new Color("#3A1238", 0.9 * Math.pow(a, 0.8))); c.fillRect(new Rect(0, H * (top + (1 - top) * i / n), W, H * (1 - top) / n + 0.5)); } } w.backgroundImage = c.getImage(); }
  if (!img) { const g = new LinearGradient(); g.colors = [new Color("#F79AB8"), new Color("#3A1238")]; g.locations = [0, 0.8]; w.backgroundGradient = g; if (shape !== "w") { const t = w.addText("\uD83D\uDC31"); t.font = Font.systemFont(fam === "small" ? 40 : 90); t.centerAlignText(); } }
  w.backgroundColor = new Color("#3A1238"); const pink = new Color("#FFC2D6"), white = Color.white(), put = (on, t, size, col, bold, lines) => { const x = on.addText(t); x.font = bold ? Font.boldRoundedSystemFont(size) : Font.mediumRoundedSystemFont(size); x.textColor = col; x.lineLimit = lines; x.minimumScaleFactor = 0.8; return x; };
  if (shape === "w") { w.setPadding(18, 20, 16, 20); const row = w.addStack(), col = row.addStack(); col.layoutVertically(); col.size = new Size(fam === "medium" ? 160 : 300, 0); put(col, words, fam === "medium" ? 21 : 34, white, true, 2); col.addSpacer(6); if (fam !== "medium") { put(col, s[3], 17, white, false, 3); col.addSpacer(8); } col.addSpacer(); put(col, "Next: " + time(next[0]) + ", " + next[5], 14, pink, false, 2); row.addSpacer(); }
  else { const small = fam === "small"; w.setPadding(16, 16, 14, 16); w.addSpacer(); put(w, words, small ? 15 : 22, white, true, 2); if (!small) { w.addSpacer(4); put(w, s[3], 15, white, false, 2); w.addSpacer(6); put(w, "Next: " + time(next[0]) + ", " + next[5], 14, pink, false, 1); } }
}
if (config.runsInWidget || config.runsInAccessoryWidget) Script.setWidget(w); else await w.presentLarge();
Script.complete();
