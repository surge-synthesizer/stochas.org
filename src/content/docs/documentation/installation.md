---
title: Installation
description: Installing Stochas
sidebar:
  order: 2
---

Stochas is free and open source. Download the latest release from the [Download](/download/) page, or directly from the [GitHub releases page](https://github.com/surge-synthesizer/stochas/releases).

Stochas does not make any sound of its own. It generates MIDI, which you route to an instrument in your DAW, or to external hardware.

## Formats

Stochas is available as a VST3 plugin, and as an AU plugin on macOS (for Logic). It is also available as a standalone application. There is no VST2 version; see the [FAQ](/faq/) for why.

## Windows

Run the Windows installer. During installation you can choose the VST3 folder to use. If you use several DAWs that do not share a VST3 folder, copy the `stochas.vst3` file to the right folder for each DAW.

A zip file is also available if you prefer to install manually.

## macOS

Open the disk image and run the installer. Plugins are installed in the standard system plugin folders:

- AU: `/Library/Audio/Plug-Ins/Components`
- VST3: `/Library/Audio/Plug-Ins/VST3`

## Linux

A `.tgz` archive is provided on the releases page.

## Troubleshooting

Make sure your DAW supports VST3 (or AU on macOS, for Logic), and rescan your plugins after installing. If Stochas still does not show up, see the [FAQ](/faq/) or [get in touch](/contact/).
