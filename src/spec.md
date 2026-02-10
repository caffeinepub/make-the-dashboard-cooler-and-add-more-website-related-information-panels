# Specification

## Summary
**Goal:** Redesign the Dashboard to feel significantly more modern and visually engaging, while adding additional website and account/productivity context panels.

**Planned changes:**
- Revamp the Dashboard tab layout and visual hierarchy while keeping existing sections (notes summary, trackers summary, recent notes, trackers list) present and functional.
- Add a new “Website Overview” section showing current hostname, full origin, current path, and a “Last updated” timestamp that refreshes on Dashboard mount.
- Add new dashboard widgets for user/account and productivity insights derived from existing data, including authentication status, a shortened principal preview when authenticated, and at least one tracker-history-based insight (with loading/skeleton state while fetching).
- Apply a single coherent Dashboard theme direction consistently across all sections, avoiding a blue/purple-dominant look and ensuring accessible hover/focus states in light and dark modes.

**User-visible outcome:** The Dashboard looks noticeably cooler and more modern, still includes all existing dashboard content, and now also displays website context plus new account/progress insight widgets.
