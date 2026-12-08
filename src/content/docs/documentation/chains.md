---
title: Chains
description: Making notes depend on each other with chains
sidebar:
  order: 6
---

A chain links one cell (the *source*) to another cell (the *target*). Chains let you create procedural patterns, such as "if this note plays, always play that other note" or "if this note does not play, never play that one".

Chains are created and edited in Chain view. In this view the cells show dashed borders, to remind you that the mouse works differently here.

## Creating chains

Drag from the source cell to the target cell. The kind of chain depends on the keys you hold while dragging:

| Drag | Result |
| --- | --- |
| Plain drag | When the source plays, the target is triggered. |
| Ctrl (Cmd on macOS) drag | When the source plays, the target is blocked and will not play. |
| Alt (Opt on macOS) drag | The chain fires when the source is *not* playing. |
| Ctrl + Alt drag | The chain fires when the source is not playing, and blocks the target. |

Chains are drawn on the grid as curved arrows from a dot on the source cell to the target cell: yellow for chains that trigger the target and red for chains that block it. The same colours are used in the chain dialog. The selected cell has a light outline, and empty cells show a dash.

![Cells in Chain view, with yellow and red chains](../../../assets/docs/chains.png)

In this example, the cell at D# 3 triggers one cell, while the cell at G 2 blocks two cells and also triggers one.

A single cell can have at most 48 chains coming into it.

## Removing chains

Right click a cell to clear the chains that point into it. Use the chain dialog below to remove individual chains.

## The chain dialog

Double-click a cell in Chain view to open the chain dialog for it. The title shows the cell and its step, for example "Chains for cell: F# 2 - step 7". The dialog lists the chains for that cell:

![The chain dialog](../../../assets/docs/chain_dialog.png)

- **Sources** are cells that trigger or block the selected cell.
- **Targets** are cells that are triggered or blocked by the selected cell.

Each chain is a row with two coloured buttons, yellow for the "plays/triggered" choice and red for the "does not play/blocked" choice. Click a button to switch it. For a source the buttons read:

- **source plays** or **source does not play**: whether the chain fires when the source plays or when it does not.
- **cell triggered** or **cell blocked**: whether the selected cell is triggered or blocked when the chain fires.

For a target they read **cell plays** or **cell does not play**, and **target triggered** or **target blocked**.

Click a chain in either list to highlight it on the grid. The round delete button at the left of a row removes that chain, and **Close** closes the dialog. While the dialog is open, click another active cell to follow it and see that cell's chains.

## Zero percent cells

A cell set to 0% is never played on its own, but it can still be played when it is triggered by a chain. Combined with chains, this lets you build notes that only play as a consequence of another note.
