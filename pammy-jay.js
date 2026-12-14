// Pammy <3 Jay widget - version 3 (plain ASCII)
var START = new Date(2026, 6, 1, 0, 0, 0)
var now = new Date()
var y = now.getFullYear() - START.getFullYear()
var m = now.getMonth() - START.getMonth()
var d = now.getDate() - START.getDate()
if (d < 0) { d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); m-- }
if (m < 0) { m += 12; y-- }
var midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0)

var ROSE = new Color("#b5473a")
var DEEP = new Color("#8a3a2f")
var SOFT = new Color("#c0857a")

var w = new ListWidget()
var g = new LinearGradient()
g.colors = [new Color("#fff1e6", 0.92), new Color("#fbd9c9", 0.9), new Color("#f4b6a6", 0.88)]
g.locations = [0, 0.55, 1]
w.backgroundGradient = g
w.setPadding(10, 14, 10, 14)
w.refreshAfterDate = new Date(midnight.getTime() + 86400000)

var title = w.addText("Pammy <3 Jay")
title.font = Font.custom("SnellRoundhand-Bold", 26)
title.textColor = ROSE
title.centerAlignText()

w.addSpacer(4)

var days = w.addText(y + " years  " + m + " months  " + d + " days")
days.font = Font.custom("SnellRoundhand-Bold", 18)
days.textColor = DEEP
days.centerAlignText()

w.addSpacer(2)

var timer = w.addDate(midnight)
timer.applyTimerStyle()
timer.font = Font.custom("SnellRoundhand-Bold", 18)
timer.textColor = SOFT
timer.centerAlignText()

if (config.runsInWidget) {
  Script.setWidget(w)
} else {
  w.presentMedium()
}
Script.complete()
