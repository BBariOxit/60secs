# 60secs Survival - Project Context & Architecture

*This document serves as the absolute source of truth for the project's architecture, constraints, and game logic. AI assistants must read and adhere to these guidelines before scaffolding or modifying code.*

## 1. PROJECT OVERVIEW

**Game Concept:** A web-based survival game inspired by "60 Seconds!".

**Gameplay Loop:**
* **Phase 1 (Action Phase):** 60 seconds to scavenge items in a 2D environment.
* **Phase 2 (Survival Phase):** Text-based, turn-based (day-by-day) bunker survival. Players manage resources (soup, water), character stats (health, hunger, thirst, sanity), and react to dynamic random events (Yes/No choices).

**CMS/Admin Dashboard:**
The game must be completely dynamic. Admins can create new Items, Characters, Events, and Endings via a UI without altering code.

---

## 2. TECH STACK & INFRASTRUCTURE CONSTRAINTS

* **Deployment Target:** VPS with 1 Core CPU (ARM/aarch64) and 6GB RAM. *(Backend MUST be CPU-optimized, hence PostgreSQL over MongoDB).*
* **Frontend & Backend:** Next.js (App Router, strict TypeScript, Turbopack). Next.js API Routes / Server Actions will act as the Authority Server.
* **Styling:** TailwindCSS.
* **Game Engine (Phase 1):** Phaser.js or PixiJS (Rendered via HTML5 Canvas, isolated from React state).
* **State Management:** Zustand (for Phase 2 UI updates and holding client-side state).
* **Database:** PostgreSQL.
* **ORM:** Prisma ORM.
* **Authentication:** NextAuth.js (Auth.js v5) connected to Prisma Adapter.

---

## 3. CORE ARCHITECTURE & DATA FLOW

**Backend Authority:**
Frontend NEVER calculates game logic. FE only renders UI and sends user choices. BE validates (Anti-cheat) and calculates stat decays, RNG events, and inventory updates.

**Dynamic Data Storage:**
To avoid complex SQL joins and save CPU, the entire current state of a player's save file is stored in a single JSONB column named `game_state` in the `game_sessions` table.

---

## 4. DATABASE SCHEMA DESIGN (PostgreSQL + Prisma)

**Auth System:**
* `users`, `user_settings` (1-to-1).

**Game Content (Static, managed by Admin):**
* `items` (code, name, type).
* `base_characters` (code, name, base_stats).
* `events` (JSONB conditions, JSONB choices, text).
* `endings` (JSONB conditions).

**Game Progress (Dynamic):**
* `game_sessions` (user_id, current_day, status, `game_state` JSONB).
* `achievements`, `user_achievements`.

---

## 5. GAME ENGINE LOGIC (BACKEND)

**The `game_state` JSONB Structure:**
Contains 3 main keys:
* `inventory` (`Record<itemCode, quantity>`)
* `flags` (`Record<flagName, boolean>` for event chaining)
* `characters` (Array of objects).

**Character Object inside `game_state`:**
* `status`: `'IN_BUNKER' | 'SCAVENGING' | 'DEAD'`.
* `stats`: Numerical values 0-100 (e.g., `hunger: 0, thirst: 50, health: 100`).
* `effects`: Array of string tags (e.g., `["SICK", "STARVING", "DEHYDRATED", "BEDRIDDEN", "INSANE"]`).
* `hidden_counters`: Counters for delayed death (e.g., `days_starving`).

**Daily Tick Logic (API: `/api/game/next-day`):**
1. Apply static stat decay (e.g., hunger -15, thirst -25).
2. Apply modifiers based on effects (e.g., if "SICK", health -20).
3. **Threshold checks:** If a stat reaches extreme limits, push new tags to effects (e.g., hunger == 0 -> push "STARVING"). Handle delayed death logic via `hidden_counters`.
4. Fetch all active events from DB, filter them using conditions against the current `game_state` (e.g., check required flags, day limits, character effects), randomly pick one, and return to FE.

**Expeditions (Scavenging):**
Handled via `status: 'SCAVENGING'` and a countdown timer inside `expedition_data`. The return is handled via special Events in the Event Pool.

---
**Objective for AI:** Keep this context in memory. All backend logic, Zustand stores, and database schemas generated must strictly follow this pattern.
