---
title: Patch Options
description: MIDI handling and patches in Stochas
sidebar:
  order: 8
---

Options on the Patch Options tab are shared by all layers and are saved with the project or patch. They cover how Stochas handles MIDI, how its random choices are made, and how playback starts. Stochas not only generates MIDI output but can also receive MIDI data from any MIDI controller.

![The Patch Options tab](../../../assets/docs/patch_options.png)

## Passthru MIDI data

This controls whether Stochas passes incoming MIDI messages on to the next plugin in the chain or to the output.

- **All** sends all incoming MIDI data out, along with the randomised sequence, on the MIDI output channel set in the layer options.
- **Unhandled** sends only the messages that Stochas did not use (through MIDI mapping).
- **None** does not pass any incoming data through.

## Respond to MIDI

This sets whether Stochas responds to incoming MIDI messages. If it is set to **No**, incoming messages are ignored. If passthru is set to Unhandled in that case, all messages are passed through.

The **MIDI Mapping** button opens a dialog where you assign incoming MIDI to actions in Stochas. See [MIDI Mapping](/documentation/midi-mapping/).

## Randomization

Randomization is either **Variable** (the default) or **Stable**.

- **Variable** generates new random values every time playback starts or loops.
- **Stable** makes the same random choices happen at any given point in the project. If you set it after some playback has happened, the random choices used in the last playback are kept and used for later playback.

## Playback mode

Controls how playback is synchronized with your DAW. See [Playback and Recording](/documentation/playback-recording/).

## Load and save patch

**Load Patch** and **Save Patch** load and save all data to a file, so you can use a whole patch in other projects.
