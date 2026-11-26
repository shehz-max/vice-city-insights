"use client";

import { useEffect, useState } from "react";

/**
 * The 8 verified cheat codes, one copy button per code. Only codes
 * agreed across two or more independent guides are listed here;
 * the other 53 are not yet verified and are never presented as
 * copyable fact. Copy writes the D-pad sequence (U/D/L/R) to the
 * clipboard with a "Copied" state. Used inside the cheats article
 * MDX, replacing the plain table.
 */
const VERIFIED_CODES: { cheat: string; sequence: string; unlock: string }[] = [
  { cheat: "$250,000", sequence: "U, R, D, L, U, L, D, R", unlock: "Finish the story" },
  { cheat: "Body Armor", sequence: "D, U, L, U, U, U, U, U, D, D", unlock: "100 workouts" },
  { cheat: "Raise Heat Level", sequence: "L, D, R, D, U, D, U", unlock: "Escape a 3-star wanted level 25 times" },
  { cheat: "Max Ammo", sequence: "D, U, R, D, L, L, U, U, D, L", unlock: "25 bronze or better range medals" },
  { cheat: "Infinite Ammo", sequence: "D, U, R, D, L, L, U, D, D, D", unlock: "25 silver or better range medals" },
  { cheat: "Vehicle Force", sequence: "D, U, L, L, R, D, L, U, D", unlock: "Kill 25 enemies with a vehicle" },
  { cheat: "Maibatsu Boomazoom", sequence: "L, U, R, D, L, L, U, L", unlock: "5 Shopping challenges" },
  { cheat: "HVY Bulldozer", sequence: "L, U, R, D, L, R, R, D", unlock: "Discover the Bulldozer" },
];

export default function CheatCodes() {
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(null), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async (cheat: string, sequence: string) => {
    try {
      await navigator.clipboard.writeText(sequence);
      setCopied(cheat);
    } catch {
      setCopied(null);
    }
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Cheat</th>
          <th>D-pad sequence</th>
          <th>Unlock challenge</th>
          <th>
            <span className="sr-only">Copy</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {VERIFIED_CODES.map((c) => (
          <tr key={c.cheat}>
            <td>
              <strong>{c.cheat}</strong>
            </td>
            <td>
              <code>{c.sequence}</code>
            </td>
            <td>{c.unlock}</td>
            <td>
              <button
                type="button"
                onClick={() => copy(c.cheat, c.sequence)}
                className="btn-secondary"
                aria-label={`Copy ${c.cheat} code`}
              >
                {copied === c.cheat ? "Copied" : "Copy"}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
