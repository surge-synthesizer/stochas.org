---
title: Interface
description: An overview of the Stochas interface
sidebar:
  order: 4
---

![The Stochas main window](../../../assets/docs/main_interface.png)

Move the mouse over any control in Stochas to see a description of it at the bottom of the window.

## Main window

- **Layer selector**: selects the active layer. There are four layers and they all play at the same time. Each layer has its own options on the Layer Options tab. Shift-click a layer button to mute or unmute the layer, and Ctrl-click (Cmd on macOS) to solo or unsolo it. Double-click the layer name next to the buttons to give the layer a descriptive name.
- **Record, Undo, Edit and Info**: at the top right.
  - **Record** toggles record mode. See [Playback and Recording](/documentation/playback-recording/).
  - **Undo** undoes the last operation. Click it again to redo.
  - **Edit** opens a dialog for copying, clearing and bulk editing. See [Bulk Editing](/documentation/bulk-editing/).
  - **Info** shows information about Stochas.
- **Edit grid**: where you enter and edit notes. See [Edit Grid](/documentation/edit-grid/). The numbers above the grid are the step numbers, and the play lights show which step is currently playing.
- **Scale and note names**: the column at the left of the grid shows the note for each row, based on the selected scale. The play button on each row previews the note. See [Layer Options](/documentation/layer-options/).
- **Steps selector**: when a layer has more than 16 steps, this appears at the bottom right of the grid and selects which range of steps of the pattern is visible for editing: 1-16, 17-32, 33-48 and so on, or All. A scroll bar at the bottom of the grid also scrolls through the steps.

  ![The steps selector](../../../assets/docs/step_selector.png)
- **Pattern selector**: selects the active pattern. Normally this changes to the same pattern on every layer (see **Pat./Layer linked** in [Global Settings](/documentation/global-settings/)). Double-click the pattern name next to the buttons to rename it.
- **View selector**: switches between the grid views: Prob, Velo, Chain, Shift and Retrig.
- **MIDI indicator**: lights up when MIDI data is received.
- **Play button and BPM**: the Play button appears when Playback mode is not Auto, and a BPM control appears in the standalone application. See [Playback and Recording](/documentation/playback-recording/).

## Options tabs

The tabs below the grid switch between:

- **Layer Options** (shown as "Layer 1 Options", "Layer 2 Options" and so on): options specific to the selected layer. See [Layer Options](/documentation/layer-options/).
- **Patch Options**: options shared by all layers, which are saved with the project. See [Patch Options](/documentation/patch-options/) and [MIDI Mapping](/documentation/midi-mapping/).
- **Groove/Swing**: a swing or groove pattern applied to all layers. See [Groove and Swing](/documentation/groove-swing/).
- **Chords**: enter several cells at once as a chord. See [Chords](/documentation/chords/).
- **Settings**: your preferences, saved on your computer rather than with the project. See [Global Settings](/documentation/global-settings/).
