---
title: Global Settings
description: User preferences in Stochas
sidebar:
  order: 13
---

The Settings tab holds your preferences. They are saved on your computer, not with the project or patch. The tab also shows the Stochas version number.

![The Settings tab](../../../assets/docs/settings_options.png)

- **Mouse Sensitivity**: a higher value makes values increase and decrease faster when you drag the mouse over them.
- **Right Click**: what right clicking a cell in the edit grid does. *Delete* clears the cell. *Cycle Down* reduces its value to the next step down.
- **Default Mono** and **Default Poly**: the probability a new cell gets in Mono and in Poly mode. In Mono mode the value is shown in the form selected by Mono Labels.
- **Default Velocity**: the velocity for newly entered cells.
- **Lowest Octave**: -2, -1 or 0. Which octave is shown as the lowest. Different programs number octaves differently, so this helps match the numbers to the program you are using with Stochas. It only changes the display and has no effect on the MIDI output.
- **Color Scheme**: Dark, Light or Custom. See the [FAQ](/faq/) for how to create a custom colour scheme.
- **Shift Key**: normally Shift-drag selects cells, while a normal drag changes cell values (or creates chains in Chain mode). *Reversed* swaps them, so a normal drag selects cells and Shift-drag changes values.
- **Pos. Offset.**: an advanced setting that makes micro adjustments to the perceived play head position. It should stay at 0 in most cases.
- **UI Scale**: the overall size of the window, from 50% to 200%, so you can enlarge the controls on a large screen or shrink them on a small one. There is also a button to restore the window to its default size.
- **MIDI Note Numbers**: show MIDI note numbers instead of note names.
- **Pat./Layer linked**: if this is on, changing the pattern on one layer changes it to the same pattern on all layers. Turn it off to let layers play different patterns.
- **Mono Labels**: how probabilities are displayed in Mono mode. *Simple* shows Low/Med/High labels and uses stepped dragging. *Rel. %* shows each cell's percentage of the total weight in its column. *Weight* shows the raw weight value.
