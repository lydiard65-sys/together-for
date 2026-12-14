// Pammy <3 Jay widget - version 6 (plain ASCII)
async function build() {
  var START = new Date(2026, 6, 1, 0, 0, 0)
  var now = new Date()
  var y = now.getFullYear() - START.getFullYear()
  var m = now.getMonth() - START.getMonth()
  var d = now.getDate() - START.getDate()
  if (d < 0) { d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); m-- }
  if (m < 0) { m += 12; y-- }
  var midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0)

  var w = new ListWidget()
  var g = new LinearGradient()
  g.colors = [new Color("#fff1e6"), new Color("#fbd9c9"), new Color("#f4b6a6")]
  g.locations = [0, 0.55, 1]
  w.backgroundGradient = g
  w.setPadding(10, 14, 10, 14)
  w.refreshAfterDate = new Date(midnight.getTime() + 86400000)

  var title = w.addText("Pammy <3 Jay")
  title.font = new Font("SnellRoundhand-Bold", 26)
  title.textColor = new Color("#b5473a")
  title.centerAlignText()

  w.addSpacer(4)

  var days = w.addText(y + " years  " + m + " months  " + d + " days")
  days.font = new Font("SnellRoundhand-Bold", 18)
  days.textColor = new Color("#8a3a2f")
  days.centerAlignText()

  w.addSpacer(2)

  var timer = w.addDate(midnight)
  timer.applyTimerStyle()
  timer.font = new Font("SnellRoundhand-Bold", 18)
  timer.textColor = new Color("#c0857a")
  timer.centerAlignText()

  return w
}

try {
  var widget = await build()
  if (config.runsInWidget) {
    Script.setWidget(widget)
  } else {
    await widget.presentMedium()
  }
} catch (e) {
  var a = new Alert()
  a.title = "Pammy Jay error"
  a.message = String(e)
  a.addAction("OK")
  await a.present()
}
Script.complete()
