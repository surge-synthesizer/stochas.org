---
title: Stochas
description: Open-source advanced probabilistic polyrhythmic sequencer plugin
template: splash
---

## Introduction

Stochas is a step sequencer that runs standalone or as a plugin in your DAW, with an emphasis on randomness: notes can be triggered by chance, chosen at random, and nudged in timing, velocity and length, so you can add as little or as much randomness as you want. It is open source and part of the [Surge Synth Team](https://surge-synth-team.org/), a group of open-source enthusiasts who maintain and support Surge Synthesizer and other open-source tools. If you find a problem or have a request, please open an issue in the [issue tracker](https://github.com/surge-synthesizer/stochas/issues). For a good overview of what Stochas can do, watch the [introductory video](https://www.youtube.com/watch?v=PRXUt9Q9EB0).

### Features
Stochas is at its core a step sequencer, which means it generates MIDI notes. As such it does not generate any sound of its own but can be used to sequence other plugins and/or hardware synthesizers. Although it can be used for basic step sequencing, its main function is to provide randomness to the step sequencing process. It does this in a few ways:
* Randomly determine whether a note should be played or not (create more dynamic and varied drum patterns)
* Randomly choose between two or more notes to play at a specific time (create random or semi-random melodic or drum lines)
* Add slight timing randomness to notes so that they play slightly before or after their position
* Add randomness to velocity and length of notes

In addition to the randomness features, it offers a wealth of features:
* Suitable for both drum and melodic programming
* Live performance features - Most features can be controlled by MIDI so that you can mute/unmute layers, switch patterns, change timing, transpose notes, etc.
* Polyrhythms - Create up to 4 simultaneous layers with different time signature, playback speed and/or number of steps per layer.
* Patterns - switch between patterns during playback for more variety.
* Timing - Parts can be played at eg half-time or double-time, etc
* Groove and humanization - Steps can be individually shifted off the grid. Basic swing can be applied, as well as grooves. Grooves can be imported from MIDI files.
* Chords - quickly select and add chords to your sequence
* Note customization - Select which MIDI notes are visible in your grid, and even customize the names (useful for drumkits). These customizations can be imported/exported. In addition you can select from standard scales to make it easy to program in melodies.
* Chain mode allows procedural programming (e.g. “if this note plays/doesn’t play then always/never play this other note”)
* Record incoming MIDI to the grid
* Themable interface

![stochas screenshot](../../assets/stochas_screenshot.png)

### Note to Audio Vitamins Customers
Stochas was previously a commercial product from Audio Vitamins and is now open source. If you are an existing Audio Vitamins customer, please be aware that they no longer provide support for it. Stochas is supported by the Surge Synth Team and is still actively supported by the original author as well. Please open an issue in the [issue tracker](https://github.com/surge-synthesizer/stochas/issues). The [introductory video](https://www.youtube.com/watch?v=PRXUt9Q9EB0) was produced when Stochas was a commercial product.
