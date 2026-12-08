---
title: Layer Options
description: Per-layer settings in Stochas
sidebar:
  order: 7
---

These options are on the Layer Options tab, and apply to the layer you are editing. Options on this tab are saved with the project or patch.

![The Layer Options tab](../../../assets/docs/layer_options.png)

## Mono and Poly

Each layer can be in one of two modes:

- In **Mono** mode, a single note is randomly selected for each step, from the cells that are on. Stochas picks the note based on the weighting (low, medium or high) given when the note was entered. The higher the weighting, the more likely the note is to be selected. For most sessions you will only use medium weighting, which gives each note an equal chance.
- In **Poly** mode, multiple notes may play on each step. The probability changes from low, medium and high to a percentage value, which lets you add weighting to root notes if you are writing an accompaniment to a lead melody. For drum programming, use Poly mode.

Poly mode has two additional options:

- **Max Poly** is the maximum number of cells that will be selected to play at the same time on a step. Note lengths are ignored.
- **Bias** adds to, or subtracts from, the probability of all notes, which determines how close to the maximum number will be played. Bias can be controlled by MIDI CC.

In the grid you can also set a cell to **ON**, which means it always plays and counts towards the maximum. A cell set to **0%** is never played on its own. It can only play when it is triggered from another cell by a [chain](/documentation/chains/).

## Scales

There are two ways to control the notes used in the grid:

- **Standard**: select the key, the scale and the starting octave. The starting octave is useful when the grid is set to show fewer than all the available MIDI notes. In standard mode the note indicators on the grid are the base colour of the theme, with the note and octave number in the middle.
- **Custom**: change the order of the notes to match any playback device or setup you wish to use. This lets you lay out the grid for different drum machines and sound effects units. In custom mode the note indicators change colour. Drag a note value (or double-click it) to change the note, and double-click near the centre of a row to edit its label. The play button next to a note previews it.

**Send to Custom** copies the current standard scale into the custom scale so you can modify it. Custom note values and labels can be saved to a file and loaded again, using the **Save** and **Load** buttons next to Note Information, so you can use them in any layer or session.

## Steps per measure, total steps, playback speed and note length

These options control the rhythmic and time signature aspects of each layer.

- **Total Steps** is the number of steps Stochas shows and plays on this layer before it repeats. The maximum is 64. All the patterns in a layer have the same length, but different layers can have different lengths.
- **Steps Per Measure** is the number of steps to play in one measure. It also controls the length of each step. When Total Steps is greater than Steps Per Measure, the grid shows a yellow line where the measure ends. The default is 16, since most music is in 4/4, which gives each step a length of a sixteenth note. For other time signatures use a lower value, for example 12 for 3/4.
- **Playback Speed** speeds up or slows down the cycle of Stochas. A value of 1 plays all the steps in a measure in time with the DAW tempo. 2 plays at double speed, and 1/2 plays at half speed.
- **Note-on Length** determines how long each note plays on a step. A value of 50% plays each note for half the length of the step. A value less than 100% gives shorter notes, resulting in staccato, and a value greater than 100% gives legato. If a note is more than one cell wide, only the final cell of its width is reduced by this setting.

Combining Total Steps and Steps Per Measure lets you create unusual and complex polyrhythms that sit off the beat. For example, a 9 step pattern with 14 steps per measure and the DAW set to 4/4 makes each step 1.14 sixteenth notes long, and the pattern repeats every 2.57 quarter notes. A rhythm that nobody could keep to, but it is possible.

## Position, velocity and length variance

The variance options add a humanised feel by randomly changing the start position, the velocity and the length of the notes. A higher value gives more variation.

- **Position Variance** moves played cells randomly forward or backward in time. A value of 50% lets a cell move halfway to the next or previous cell. This is added to any groove or swing.
- **Velocity Variance** varies the velocity up or down. For the best results, cells should have a velocity lower than 127 so the velocity can vary in both directions.
- **Length Variance** varies the length of the played cells. The value is a percentage of the actual cell length, so it only ever shortens a note. A value of 100% lets a cell's length decrease all the way to 0.

## Other layer options

- **Mute Layer** prevents the layer from producing any notes. It continues to randomize its selection.
- **Mute All** mutes every layer. When all the layers are muted, the button changes to **Unmute All**.
- **Visible Rows** sets how many note rows are available for the layer. Reduce it if you do not need all the notes. Use the mouse wheel or the scroll bar to move through the visible rows.
- **Output Midi Chan** is the MIDI channel used to send out this layer's notes. Stochas can send on 16 channels, so it can drive a number of different instruments.
- **Overlapped notes** decides what happens when a note is triggered while it is already playing. The playing note can be trimmed (**Trim**), or the two notes can be combined as a single note (**Join**).
