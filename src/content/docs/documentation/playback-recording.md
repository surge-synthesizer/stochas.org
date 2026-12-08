---
title: Playback and Recording
description: Playback modes, recording and standalone use
sidebar:
  order: 10
---

## Playback

By default Stochas plays in sync with your DAW: it starts and stops with the DAW transport and follows its tempo. The **Playback mode** control, on the [Patch Options](/documentation/patch-options/) tab, changes this:

- **Auto**: playback is synchronized with the DAW.
- **Instant**, **Step**, **Beat**, **Measure**: playback is started manually with the **Play** button, which appears at the top of the window whenever the mode is not Auto. Playback only starts while the DAW is playing. With Step, Beat or Measure, playback starts when that division is reached after Play is pressed, and the Play button shows *Standby* until then. With Instant, playback starts as soon as Play is pressed.

Manual playback only starts when the DAW transport is playing.

## Recording

Click the **Record** button to turn on record mode. Recording only takes place while playback is running, and it ends automatically when playback stops. MIDI notes that Stochas receives, and that are not mapped to anything in [MIDI Mapping](/documentation/midi-mapping/), are recorded into the current pattern and layer.

Recording can also be started, stopped or toggled by a MIDI mapping, and by an automation parameter (see [Automation](/documentation/automation/)).

## Standalone

Stochas can also run as a standalone application, without a DAW.

![The top of the standalone window](../../../assets/docs/standalone_header.png)

In standalone mode:

- A **BPM** control next to the Play button sets the tempo.
- Playback is started and stopped with the **Play** button.
- The cog next to the Play button opens the **Standalone Settings**, where you can choose to send **MIDI clock** and **MIDI transport** (start and stop) messages, so Stochas can drive other software and hardware.
- The **Options** button at the top left opens the audio and MIDI configuration.

### Audio and MIDI settings

Choose **Audio/MIDI Settings** from the Options button to set up the devices Stochas uses:

![The Audio/MIDI Settings window](../../../assets/docs/standalone_audio_midi_settings.png)

- **Output** and **Test**: the audio output device, and a button to play a test sound.
- **Active output channels**: which output channels are in use.
- **Sample rate** and **Audio buffer size**.
- **Active MIDI inputs**: the MIDI devices Stochas receives from, such as a keyboard or controller. There is also a **Bluetooth MIDI** button for connecting wireless devices.
- **MIDI Output**: where Stochas sends its notes, for example to a hardware synthesizer or to another application.
