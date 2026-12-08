---
title: Bulk Editing
description: Copying, clearing and bulk-editing patterns, layers and cells
sidebar:
  order: 11
---

The **Edit** button opens a dialog with three tabs: Pattern, Layer and Selection. Choose an action, and the dialog describes what will happen before you confirm with OK.

## Pattern

- **Clear** all cell data from the current pattern.
- **Copy** cell data from another pattern. Choose the source layer and pattern.

## Layer

- **Clear** all data from the current layer.
- **Copy** all data from another layer.
- **Copy scale** information from another layer.

## Selection

These actions apply to the cells you selected in the grid (hold Shift and drag to select cells):

- **Clear** the selected cells.
- **Adjust Velocity** of the selected cells.
- **Adjust Probability** of the selected cells.
- **Repeat to end of pattern**, which repeats the selected cells until the end of the pattern.

Adjustments can be **Relative** or **Absolute**:

- A relative adjustment changes the existing values. For probability the choices are Half or Double.
- An absolute adjustment sets every selected cell to the chosen value. For velocity the choices are 10 to 120 in steps of 10, and 127. For probability they are 0% (never), 25% (low), 50% (medium) and On (high).
