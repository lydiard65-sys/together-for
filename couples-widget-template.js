// Couples widget template - template version 1
// ============================================================
//  HOW TO SET UP YOUR COUPLES WIDGET
// ============================================================
//  1. Install the free "Scriptable" app from the App Store.
//  2. Open Scriptable, tap the "+" to make a new script,
//     and paste this whole script into it. Name it something
//     like "Together".
//  3. Tap the play button to run the script once. Type your
//     two names, then pick your start date. You'll see a
//     preview of your widget.
//  4. Go to your home screen, long-press an empty spot, tap
//     "+" (or Edit > Add Widget), find Scriptable, pick a
//     size and add it. Long-press the new widget, tap
//     "Edit Widget", and choose your script.
//     Lock screen: long-press the lock screen, tap
//     "Customise", tap a widget area and choose Scriptable,
//     then pick your script.
//  5. To change the names or date later, just run the script
//     again in Scriptable. Your current settings are filled in.
//
//  OPTIONAL: to use one script for several widgets with
//  different couples, edit the widget and type this in the
//  "Parameter" field:  Name1|Name2|YYYY-MM-DD
//  For example:  Sam|Alex|2024-06-15
//  The parameter overrides the saved settings for that widget.
//  Leave it empty to use the settings you saved in step 3.
// ============================================================

var SETTINGS_FILE = "couples-widget-settings.json";

function settingsPath() {
  var fm = FileManager.local();
  return fm.joinPath(fm.documentsDirectory(), SETTINGS_FILE);
}

function parseDateString(s) {
  var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s || "").trim());
  if (!m) return null;
  var y = +m[1], mo = +m[2], d = +m[3];
  var dt = new Date(y, mo - 1, d, 0, 0, 0);
  if (dt.getFullYear() != y || dt.getMonth() != mo - 1 || dt.getDate() != d) return null;
  return dt;
}

function dateString(dt) {
  function p(n) { return (n < 10 ? "0" : "") + n; }
  return dt.getFullYear() + "-" + p(dt.getMonth() + 1) + "-" + p(dt.getDate());
}

function cleanSettings(o) {
  if (!o) return null;
  var n1 = String(o.name1 || "").trim();
  var n2 = String(o.name2 || "").trim();
  var start = o.start instanceof Date ? o.start : parseDateString(o.start);
  if (!n1 || !n2 || !start) return null;
  return { name1: n1, name2: n2, start: start };
}

function loadSettings() {
  try {
    var fm = FileManager.local();
    var p = settingsPath();
    if (!fm.fileExists(p)) return null;
    return cleanSettings(JSON.parse(fm.readString(p)));
  } catch (e) {
    return null;
  }
}

function saveSettings(s) {
  var fm = FileManager.local();
  fm.writeString(settingsPath(), JSON.stringify({ name1: s.name1, name2: s.name2, start: dateString(s.start) }));
}

function parseParameter(p) {
  if (p == null) return null;
  var parts = String(p).split("|");
  if (parts.length != 3) return null;
  return cleanSettings({ name1: parts[0], name2: parts[1], start: parts[2] });
}

function resolveSettings() {
  var fromParam = null;
  try { fromParam = parseParameter(args.widgetParameter); } catch (e) {}
  return fromParam || loadSettings();
}

function diff(START) {
  var now = new Date();
  var y = now.getFullYear() - START.getFullYear();
  var m = now.getMonth() - START.getMonth();
  var d = now.getDate() - START.getDate();
  if (d < 0) { d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); m-- }
  if (m < 0) { m += 12; y-- }
  return { y: y, m: m, d: d };
}

function makeSetupWidget(fam) {
  var w = new ListWidget();
  var isLock = fam && fam.indexOf("accessory") == 0;
  if (isLock) {
    w.addAccessoryWidgetBackground = false;
    w.backgroundColor = Color.clear();
    w.setPadding(0, 0, 0, 0);
  } else {
    var g = new LinearGradient();
    g.colors = [new Color("#fff1e6"), new Color("#fbd9c9"), new Color("#f4b6a6")];
    g.locations = [0, 0.55, 1];
    w.backgroundGradient = g;
    w.setPadding(12, 12, 12, 12);
  }
  if (fam == "accessoryInline") {
    w.addText("Open Scriptable and run this script to set up");
    return w;
  }
  var t = w.addText("Open Scriptable and run this script to set up");
  t.font = new Font("SnellRoundhand-Bold", isLock ? 11 : (fam == "small" ? 16 : 22));
  t.minimumScaleFactor = 0.5;
  t.centerAlignText();
  if (!isLock) t.textColor = new Color("#b5473a");
  return w;
}

function buildLock(fam, S) {
  var LABEL = S.name1 + " <3 " + S.name2;
  var START = S.start;
  var c0 = diff(START);
  var y = c0.y, m = c0.m, d = c0.d;
  var now = new Date();
  var midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
  var w = new ListWidget();
  w.refreshAfterDate = new Date(midnight.getTime() + 86400000);
  if (fam == "accessoryInline") {
    w.addText(LABEL + " " + y + "y " + m + "m " + d + "d");
    return w;
  }
  var circ = fam == "accessoryCircular";
  w.addAccessoryWidgetBackground = false;
  w.backgroundColor = Color.clear();
  w.setPadding(0, 0, 0, 0);
  var t = w.addText(circ ? S.name1.charAt(0).toUpperCase() + "<3" + S.name2.charAt(0).toUpperCase() : LABEL);
  t.font = new Font("SnellRoundhand-Bold", circ ? 10 : 12);
  t.minimumScaleFactor = 0.5;
  t.centerAlignText();
  var r = w.addText(y + "y " + m + "m " + d + "d");
  r.font = new Font("SnellRoundhand-Bold", circ ? 9 : 11);
  r.minimumScaleFactor = 0.5;
  r.centerAlignText();
  var c = w.addDate(midnight);
  c.applyTimerStyle();
  c.font = new Font("SnellRoundhand-Bold", circ ? 8 : 11);
  c.minimumScaleFactor = 0.5;
  c.centerAlignText();
  return w;
}
async function build(S) {
  var LABEL = S.name1 + " <3 " + S.name2;
  var fam = config.widgetFamily || "large";
  var k = fam == "small" ? 0.45 : (fam == "medium" ? 0.65 : 1);
  var START = S.start;
  var c0 = diff(START);
  var y = c0.y, m = c0.m, d = c0.d;
  var now = new Date();
  var midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
  var w = new ListWidget();
  var g = new LinearGradient();
  g.colors = [new Color("#fff1e6"), new Color("#fbd9c9"), new Color("#f4b6a6")];
  g.locations = [0, 0.55, 1];
  w.backgroundGradient = g;
  w.setPadding(Math.round(20 * k), Math.round(20 * k), Math.round(20 * k), Math.round(20 * k));
  w.refreshAfterDate = new Date(midnight.getTime() + 86400000);
  var title = w.addText(LABEL);
  title.font = new Font("SnellRoundhand-Bold", Math.round(40 * k));
  title.textColor = new Color("#b5473a");
  title.centerAlignText();
  w.addSpacer(Math.round(12 * k));
  var days = w.addText(y + " years  " + m + " months  " + d + " days");
  days.font = new Font("SnellRoundhand-Bold", Math.round(26 * k));
  days.textColor = new Color("#8a3a2f");
  days.centerAlignText();
  w.addSpacer(Math.round(8 * k));
  var timer = w.addDate(midnight);
  timer.applyTimerStyle();
  timer.font = new Font("SnellRoundhand-Bold", Math.round(26 * k));
  timer.textColor = new Color("#c0857a");
  timer.centerAlignText();
  return w;
}

async function runSetup(current) {
  var a = new Alert();
  a.title = current ? "Change your widget" : "Set up your widget";
  a.message = "Type your two names, then tap Next to pick your start date.";
  a.addTextField("First name", current ? current.name1 : "");
  a.addTextField("Second name", current ? current.name2 : "");
  a.addAction("Next");
  a.addCancelAction("Cancel");
  var idx = await a.presentAlert();
  if (idx == -1) return null;
  var n1 = String(a.textFieldValue(0) || "").trim();
  var n2 = String(a.textFieldValue(1) || "").trim();
  if (!n1 || !n2) {
    var e = new Alert();
    e.title = "Almost there";
    e.message = "Please type both names, then run the script again.";
    e.addAction("OK");
    await e.present();
    return null;
  }
  var dp = new DatePicker();
  dp.initialDate = current ? current.start : new Date();
  var picked;
  try {
    picked = await dp.pickDate();
  } catch (err) {
    return null; // date picker cancelled
  }
  if (!picked) return null;
  var s = { name1: n1, name2: n2, start: new Date(picked.getFullYear(), picked.getMonth(), picked.getDate(), 0, 0, 0) };
  saveSettings(s);
  var done = new Alert();
  done.title = "Saved!";
  done.message = s.name1 + " <3 " + s.name2 + ", together since " + dateString(s.start) + ".\nHere is your preview. Now add the Scriptable widget to your home screen or lock screen and choose this script.";
  done.addAction("Show preview");
  await done.present();
  return s;
}

try {
  if (config.runsInWidget) {
    var fam = config.widgetFamily || "";
    var S = resolveSettings();
    var widget;
    if (!S) {
      widget = makeSetupWidget(fam);
    } else {
      widget = fam.indexOf("accessory") == 0 ? buildLock(fam, S) : await build(S);
    }
    Script.setWidget(widget);
  } else {
    var current = loadSettings();
    var saved = await runSetup(current);
    var show = saved || current;
    if (show) {
      var preview = await build(show);
      await preview.presentLarge();
    }
  }
} catch (e) {
  var a = new Alert();
  a.title = "Couples widget error";
  a.message = String(e);
  a.addAction("OK");
  await a.present();
}
Script.complete();
