---
title: MIDI Mapping
description: Controlling Stochas with MIDI
sidebar:
  order: 9
---

MIDI mapping lets you control Stochas using a MIDI track, a controller or another instance of Stochas. It works when **Respond to MIDI** is set to Yes on the [Patch Options](/documentation/patch-options/) tab. Click **MIDI Mapping...** there to open the mapping dialog.

![The MIDI Mapping dialog](../../../assets/docs/midi_mapping.png)

## Editing mappings

Each row in the dialog is one mapping. A mapping has:

- **Action**: what to control.
- **Target**: which layer the action applies to, or *All Layers*. Some actions, such as Playback, do not need a target, and the target is greyed out.
- **Value**: the value to set. For some actions, such as Set Position Variance, the value is *CC Value*, so it comes from the controller value.
- **Chan** and **Msg**: the MIDI channel and the message that triggers the action. This is shown as a note name (for example `C -1`) or a controller (for example `CC2`).

To assign a message, click **Learn** and then press a key, pad or button on your controller. Click the round button at the left of a row to delete that mapping. The buttons at the bottom of the dialog are **Add New** to add a mapping, **Reset to Default** to restore the default mappings, **Clear** to remove all mappings, and **Close**.

Stochas comes with a set of default mappings, for example notes starting at C -1 on channel 1 change the pattern to 1, 2 and so on, and later notes toggle mute on each layer. Use Reset to Default to get them back at any time.

## Actions

| Action | What it does |
| --- | --- |
| Change Pattern | Changes the playing pattern to a value from 1 to 8, or to the next or previous pattern. |
| Mute/Unmute | Mutes, unmutes or toggles mute. |
| Set Speed | Sets the playback speed to 1/16, 1/8, 1/4, 1/2, 1, 2 or 4. It can also double or halve the current speed. |
| Transpose | Transposes the layer in semitones, or by one or two octaves. |
| Relative Transpose | Transposes relative to the current transposition. |
| Set Num Steps | Sets the number of steps (1-16, 24, 32, 48 or 64). |
| Set Poly Bias | Sets how close to the maximum polyphony Stochas selects notes. |
| Set Position Variance | Sets the position variance. |
| Playback | Starts, stops or toggles manual playback. |
| Record | Starts, stops or toggles recording. |
| Reset Action | Cancels the values set by Transpose, Relative Transpose, Set Num Steps, Set Poly Bias and Set Position Variance, returning the layer to its own settings. |

Each action can be applied to all layers or to one particular layer.
