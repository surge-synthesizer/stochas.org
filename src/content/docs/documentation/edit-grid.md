---
title: Edit Grid
description: Entering and editing notes in the grid
sidebar:
  order: 5
---

The edit grid works differently depending on which view is selected. The view is chosen with the selector at the right, below the grid:

![The view selector: Prob, Velo, Chain, Shift and Retrig](../../../assets/docs/view_modes.png)

In every view, the layer you were previously editing is shown on the grid as black boxes around its cells, which is useful when you are writing an accompaniment for a melody.

## Probability view

This is the default view, used to add and remove cells and to edit their lengths. Click a cell to enter a note. A new note gets the default value set in the [Settings](/documentation/global-settings/), which is medium (`Med`) in Mono mode.

- **Change the probability**: click the cell several times, or click and drag it up or right. In Mono mode this cycles through low, medium and high. In Poly mode the probability is a percentage. Cells are coloured by their probability, from green for 0% through yellow and orange to red for 100%.
- **Remove a cell**: right click it, or select it and press the Delete key. What right click does can be changed in the Settings.
- **Change the length**: move the cursor to the right edge of the selected cell until it changes to a resize icon, then drag. Right click to reset the length. To create a length that runs past the end of the sequence, drag left of the cell to wrap around.
- **Select several cells**: hold Shift and drag over them. The Delete key clears the selected cells, and the arrow keys move them. The [Bulk Editing](/documentation/bulk-editing/) dialog has more selection actions.

A note that is longer than one step shows a bar stretching from the cell across the steps it covers, ending in a small square at the end of its length, as in the example below. The note being edited (shown with a light outline) has this square raised above the bar. Notes that are not being edited show a single line without it.

![A selected note whose length has been extended](../../../assets/docs/note_length.png)

## Velocity view

In this view the notes are blue and show their MIDI velocity value. The darker the colour, the higher the velocity. Click a cell several times, or click and drag up or down, to change its velocity. New notes use the default velocity from the Settings, which is 127 unless you change it. Right click a note to set its velocity to 0, which makes it quick to get to the lower velocity range.

## Chain view

Chains let you control which notes can or cannot play depending on whether another note has played. See [Chains](/documentation/chains/).

## Shift view

Shift moves a note to play in between the grid positions, similar to ghost notes or accidentals. Negative values play the note sooner and positive values play it later. A value of -50 plays the note halfway between the previous step and the step it is on. Click the note and drag up or right to play it later, or down or left to play it earlier. Right click the note to return it to 0, so it plays on the grid.

## Retrig view

Retrig makes a cell play several times at its position, which is useful for things like drum fills. The value is how many times the cell is triggered, from 1 (the default) up to 8. A cell that retriggers cannot be longer than one step.

## Adding and removing cells in other views

Cells can be added and removed in the Velocity, Shift and Retrig views as well as in the Probability view.
