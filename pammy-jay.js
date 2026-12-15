function buildLock(fam) {
  var START = new Date(2026, 6, 1, 0, 0, 0);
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
    w.addText("Pammy <3 Jay " + y + "y " + m + "m " + d + "d");
    return w;
  }
  w.addAccessoryWidgetBackground = true;
  var t = w.addText(fam == "accessoryCircular" ? "P<3J" : "Pammy <3 Jay");
  t.font = new Font("SnellRoundhand-Bold", 16);
  t.centerAlignText();
  var r = w.addText(y + "y " + m + "m " + d + "d");
  r.font = new Font("SnellRoundhand-Bold", 13);
  r.centerAlignText();
  var c = w.addDate(midnight);
  c.applyTimerStyle();
  c.font = new Font("SnellRoundhand-Bold", 13);
  c.centerAlignText();
  return w;
}
async function build() {
  var START = new Date(2026, 6, 1, 0, 0, 0);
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
  w.setPadding(20, 20, 20, 20);
  w.refreshAfterDate = new Date(midnight.getTime() + 86400000);
  var title = w.addText("Pammy <3 Jay");
  title.font = new Font("SnellRoundhand-Bold", 40);
  title.textColor = new Color("#b5473a");
  title.centerAlignText();
  w.addSpacer(12);
  var days = w.addText(y + " years  " + m + " months  " + d + " days");
  days.font = new Font("SnellRoundhand-Bold", 26);
  days.textColor = new Color("#8a3a2f");
  days.centerAlignText();
  w.addSpacer(8);
  var timer = w.addDate(midnight);
  timer.applyTimerStyle();
  timer.font = new Font("SnellRoundhand-Bold", 26);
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
