"use client";

import { useState } from "react";

/*
 * GTA 6 100% checklist. The 35 tasks come from the in-game Progress
 * menu (Progress > Stats > 100% Completion) as reported by launch
 * guides. Nothing here is permanently missable. State lives in
 * localStorage under a versioned, namespaced key, with a try/catch
 * around storage because Safari private mode throws. Each item has
 * a stable data id, never keyed by index, so inserting an item
 * mid-list never shifts a saved tick. Progress is announced via
 * an aria-live region. Print CSS hides the progress bar and the
 * buttons and prints clean checkboxes.
 */
const STORAGE_KEY = "vci-checklist-v1";

type Task = { id: string; label: string; note?: string };

const GROUPS: { id: string; title: string; desc: string; tasks: Task[] }[] = [
  {
    id: "story",
    title: "Story and Tasks",
    desc: "Main story and robbery work. Worth 45% of the total with Exploration and Activities at 45% and Discovery at 10%.",
    tasks: [
      { id: "story-missions", label: "Finish all 91 story missions" },
      { id: "story-optional", label: "Complete 100 optional tasks" },
      { id: "story-gangs", label: "Gang Operations, 39 of 39" },
      { id: "story-bank-jobs", label: "Bank Jobs, 22 of 22", note: "14 small, 8 large. Unlocks after Chapter 3, Credit Check." },
      { id: "story-payday", label: "Payday Loan Jobs, 7 of 7" },
      { id: "story-smash", label: "Smash n Grabs, 34 of 35", note: "20 jewelry stores, 15 pawn shops." },
      { id: "story-stickups", label: "Stick Ups, 50 of 91" },
      { id: "story-vaults", label: "Bank Vaults, 8 of 8", note: "Unlocks via the Chapter 4 optional job That Is Where The Money Is." },
      { id: "story-fence-narcotics", label: "Fence $100,000 of narcotics" },
      { id: "story-fence-jewelry", label: "Fence $100,000 of jewelry" },
      { id: "story-launder", label: "Launder $250,000 of marked bills" },
      { id: "story-fence-vehicles", label: "Fence $200,000 of vehicles" },
    ],
  },
  {
    id: "exploration",
    title: "Exploration and Activities",
    desc: "Collectibles, scans, races, shooting, stunts and minigames across Leonida.",
    tasks: [
      { id: "explore-kenton", label: "Kenton Sets, 5 of 7" },
      { id: "explore-underwater", label: "Underwater Discoveries, 33 of 33" },
      { id: "explore-cards", label: "Collectible Card Sets, 15 of 18", note: "480 cards in 18 sets in total." },
      { id: "explore-waink", label: "Scan 100 WAiNK Locations" },
      { id: "explore-magazines", label: "Magazines, Books and Comics, 30 of 34", note: "27 magazines plus 7 book swaps." },
      { id: "explore-meditation", label: "Meditation Spots, 15", note: "10 places, 18 sessions, once per character." },
      { id: "explore-flamingos", label: "Destroy 100 of 125 Cocaine Flamingos", note: "Pink flamingos with black-and-white beaks. Shoot the body and a package drops." },
      { id: "explore-playlists", label: "Unique Playlists, 2 of 2" },
      { id: "explore-styles", label: "Styles Discovered, 70 of 79" },
      { id: "explore-races", label: "Win 30 Unique Races" },
      { id: "explore-race-gold", label: "Race Challenge Gold Medals, 10" },
      { id: "explore-shooting-gold", label: "Shooting Range Gold Medals, 42" },
      { id: "explore-drones", label: "Drone Time Trials, 42 of 42", note: "Across 14 Top Fun locations." },
      { id: "explore-stunts", label: "Stunts, 300" },
      { id: "explore-challenges", label: "Challenges, 70 of 80" },
      { id: "explore-bret", label: "Bret Target Decks, 15 of 15" },
      { id: "explore-games", label: "Video Games Played, 4" },
      { id: "explore-pool", label: "Pool Opponents Beaten, 5" },
      { id: "explore-golf", label: "Mini Golf Locations, 2" },
      { id: "explore-basketball", label: "Basketball Hoops, 90" },
    ],
  },
  {
    id: "discovery",
    title: "Discovery",
    desc: "What the WAiNK app finds: weapons, vehicles and animals.",
    tasks: [
      { id: "discovery-weapons", label: "Discover 50 of 66 weapons" },
      { id: "discovery-vehicles", label: "Scan 200 of 277 vehicles" },
      { id: "discovery-animals", label: "Study 100 of 255 animals", note: "Use binoculars. 255 records in the database in total." },
    ],
  },
];

const ALL_IDS = GROUPS.flatMap((g) => g.tasks.map((t) => t.id));
const TOTAL = ALL_IDS.length;

function loadChecked(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (typeof parsed !== "object" || parsed === null) return {};
    const out: Record<string, boolean> = {};
    for (const id of ALL_IDS) {
      if ((parsed as Record<string, unknown>)[id] === true) out[id] = true;
    }
    return out;
  } catch {
    return {};
  }
}

function saveChecked(next: Record<string, boolean>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable (for example Safari private mode). The
    // checklist still works for this session, it just is not saved.
  }
}

export default function Checklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => loadChecked());
  const done = ALL_IDS.filter((id) => checked[id]).length;
  const pct = Math.round((done / TOTAL) * 100);

  const toggle = (id: string) => {
    const next = { ...checked, [id]: !checked[id] };
    if (!next[id]) delete next[id];
    setChecked(next);
    saveChecked(next);
  };

  const reset = () => {
    setChecked({});
    saveChecked({});
  };

  return (
    <div>
      <div className="hud-panel p-4">
        <p aria-live="polite" className="hud-readout text-[22px] leading-none text-text">
          {done} of {TOTAL} complete
        </p>
        <p className="mt-1 text-[13px] text-muted">{pct}% done</p>
        <div
          className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surface print:hidden"
          role="progressbar"
          aria-valuenow={done}
          aria-valuemin={0}
          aria-valuemax={TOTAL}
          aria-label={`${done} of ${TOTAL} tasks complete`}
        >
          <div className="h-full bg-accent" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="mt-4 flex gap-3 print:hidden">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center rounded-lg border border-line bg-surface px-4 text-[15px] font-semibold text-text hover:border-text"
        >
          Reset progress
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-11 items-center rounded-lg border border-line bg-surface px-4 text-[15px] font-semibold text-text hover:border-text"
        >
          Print checklist
        </button>
      </div>

      {GROUPS.map((group) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="mt-8">
          <h2 id={`${group.id}-heading`} className="font-display text-[22px] font-bold">
            {group.title}
          </h2>
          <p className="mt-1 text-[15px] text-muted">{group.desc}</p>
          <ul className="mt-4 space-y-2">
            {group.tasks.map((task) => (
              <li key={task.id} className="border border-line bg-surface">
                <label className="flex min-h-11 cursor-pointer items-start gap-3 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={Boolean(checked[task.id])}
                    onChange={() => toggle(task.id)}
                    className="mt-1 h-5 w-5 shrink-0 accent-accent"
                  />
                  <span className="text-base text-text">
                    {task.label}
                    {task.note ? <span className="block text-[14px] text-muted">{task.note}</span> : null}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
