---
title: Documentation
description: User guide for Stochas
sidebar:
  label: About Stochas
  order: 1
---

This is the user guide for Stochas. See [What's New](/whats-new/) for the latest features and changes.

## The grid

The main component of Stochas is the grid. Each cell in the grid represents a possible note that can be triggered.

- The **column** of a cell is a point in time, or *step*, in the sequence. By default there are 16 steps per measure.
- The **row** of a cell is a MIDI note. Rows can be customized to play different notes, or standard keys and scales can be loaded to make it easier to play in a certain key.

Up to 128 rows and 64 steps can be used.

Each cell has a number of properties:

- **Probability**: how likely the cell is to trigger its note. This is the main property.
- **Velocity** and **length**.
- **Shift**: the note is moved slightly forward or backward in time.
- **Chain dependency**: the note will or will not play depending on whether another cell has played.

## Layers and patterns

There are four grids, called *layers*. Each layer has its own set of cells, and all four layers play simultaneously. Each layer can have its own independent settings. For example, layer 2 can play back at a quarter of the speed of layer 1, or layer 3 can have a different number of steps than layers 1 and 2 to create polyrhythms. Layers can also use different sets of MIDI notes, or even different MIDI channels.

Each layer has a set of eight *patterns*. A pattern is a separate grid of cells. When you change pattern through the user interface, that pattern number is selected on every layer. Patterns let you create different sections of a song, and you can switch between them using MIDI.

## Probability modes

The probability mode is one of the core concepts of Stochas. It is set independently for each layer.

- In **Mono** mode, each step plays one note. The note is randomly selected from the cells that are turned on in that step. A cell with a higher probability is more likely to be selected.
- In **Poly** mode, each cell in a step plays (or does not play) according to its own probability. This mode is recommended for drum programming. A maximum polyphony can be set, so you can, for example, create five possible notes for a step and have Stochas randomly select two of them to play.

See [Layer Options](/documentation/layer-options/) for details.
