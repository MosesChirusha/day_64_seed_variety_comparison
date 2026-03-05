# Day 64: Seed Variety Comparison (Agriculture)

A simple, interactive tool that helps farmers and gardeners compare seed varieties side‑by‑side. Evaluate yield, cost, and maturity days to choose the best seed for your land.


## Overview

**Day 64** of the 90 Days Challenge tackles a common agricultural decision problem: **choosing the right seed variety**. With dozens of hybrids, varieties, and local landraces available, farmers often struggle to compare them objectively. Factors like yield potential, cost per bag, and days to maturity can make or break a season.

This project provides a **simple, visual comparison tool** where users can add different seed varieties and instantly see which one performs best in three key metrics:
- **Yield** (kg per hectare)
- **Cost** (price per bag/unit)
- **Days to harvest** (maturity)

The tool highlights the top performer in each category with distinct background colors, and a summary panel shows the best variety for each metric. All data is saved in the browser’s `localStorage`, so your list persists between sessions.

## Features

### Core Functionality
- **Add Seed Varieties** – Enter name, yield, cost, and days to harvest.
- **Automatic Highlighting** – The highest yield, lowest cost, and shortest maturity are highlighted in different colors.
- **Best‑in‑Class Summary** – A panel below the table shows which variety leads in each category.
- **Delete Varieties** – Remove any seed with one click.
- **Reset to Samples** – Restore a set of example varieties with one button.
- **Persistent Storage** – All data is saved in `localStorage` – close the browser and come back later, your list is still there.

### User Experience
- **Clean, Agricultural UI** – Soothing greens, rounded corners, and clear typography.
- **Mobile‑Responsive Table** – Horizontal scroll on small screens ensures all data is visible.
- **Instant Feedback** – Highlights update as soon as you add or remove a variety.
- **No Accounts or Tracking** – Complete privacy; data never leaves your browser.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Structure and semantics |
| **CSS3** | Styling, responsive table, highlights, layout |
| **Vanilla JavaScript** | All logic: adding, deleting, comparing, localStorage sync |
| **localStorage** | Persistent client‑side storage of seed list |

The entire application is a single HTML file – no frameworks, no dependencies, no build steps.

