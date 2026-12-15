// Pammy <3 Jay widget - version 10
function buildLock(fam) {
  var START = new Date(2026, 7, 1, 0, 0, 0);
  var now = new Date();
  var y = now.getFullYear() - START.getFullYear();
  var m = now.getMonth() - START.getMonth();
  var d = now.getDate() - START.getDate();
  if (d < 0) { d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); m-- }
  if (m < 0) { m += 12; y-- }
  var midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
  var w = new ListWidget();
  w.refreshAfterDate = new Date(midnight.getTime() + 86400000);
  if (fam == "accessoryInline") {
    w.addText("Pammy & Jay " + y + "y " + m + "m " + d + "d");
    return w;
  }
  var circ = fam == "accessoryCircular";
  w.addAccessoryWidgetBackground = false;
  w.backgroundColor = Color.clear();
  w.setPadding(0, 0, 0, 0);
  var t = w.addText(circ ? "P&J" : "Pammy & Jay");
  t.font = new Font("SnellRoundhand-Black", circ ? 10 : 12);
  t.minimumScaleFactor = 0.5;
  t.centerAlignText();
  var r = w.addText(y + "y " + m + "m " + d + "d");
  r.font = new Font("SnellRoundhand-Black", circ ? 9 : 11);
  r.minimumScaleFactor = 0.5;
  r.centerAlignText();
  var c = w.addDate(midnight);
  c.applyTimerStyle();
  c.font = new Font("SnellRoundhand-Black", circ ? 8 : 11);
  c.minimumScaleFactor = 0.5;
  c.centerAlignText();
  return w;
}
async function build() {
  var fam = config.widgetFamily || "large";
  var k = fam == "small" ? 0.45 : (fam == "medium" ? 0.65 : 1);
  var START = new Date(2026, 7, 1, 0, 0, 0);
  var now = new Date();
  var y = now.getFullYear() - START.getFullYear();
  var m = now.getMonth() - START.getMonth();
  var d = now.getDate() - START.getDate();
  if (d < 0) { d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); m-- }
  if (m < 0) { m += 12; y-- }
  var midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
  var w = new ListWidget();
  var g = new LinearGradient();
  g.colors = [new Color("#fff1e6"), new Color("#fbd9c9"), new Color("#f4b6a6")];
  g.locations = [0, 0.55, 1];
  w.backgroundGradient = g;
  w.setPadding(Math.round(20 * k), Math.round(20 * k), Math.round(20 * k), Math.round(20 * k));
  w.refreshAfterDate = new Date(midnight.getTime() + 86400000);
  var title = w.addText("Pammy & Jay");
  title.font = new Font("SnellRoundhand-Black", Math.round(40 * k));
  title.textColor = new Color("#b5473a");
  title.centerAlignText();
  w.addSpacer(Math.round(12 * k));
  var days = w.addText(y + " years  " + m + " months  " + d + " days");
  days.font = new Font("SnellRoundhand-Black", Math.round(26 * k));
  days.textColor = new Color("#8a3a2f");
  days.centerAlignText();
  w.addSpacer(Math.round(8 * k));
  var timer = w.addDate(midnight);
  timer.applyTimerStyle();
  timer.font = new Font("SnellRoundhand-Black", Math.round(26 * k));
  timer.textColor = new Color("#c0857a");
  timer.centerAlignText();
  return w;
}
try {
  var fam = config.widgetFamily || "";
  var widget = fam.indexOf("accessory") == 0 ? buildLock(fam) : await build();
  if (config.runsInWidget) {
    Script.setWidget(widget);
  } else {
    await widget.presentLarge();
  }
} catch (e) {
  var a = new Alert();
  a.title = "Pammy Jay error";
  a.message = String(e);
  a.addAction("OK");
  await a.present();
}
Script.complete();
