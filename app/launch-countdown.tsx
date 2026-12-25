"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";

const LAUNCH = Date.parse("2027-01-04T08:00:00+05:30");

function split(ms: number): [string, string][] {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    [String(Math.floor(s / 86400)), "Days"],
    [String(Math.floor((s % 86400) / 3600)), "Hours"],
    [String(Math.floor((s % 3600) / 60)), "Min"],
    [String(s % 60), "Sec"],
  ];
}

/** Homepage countdown for the next launch. Remove or repoint after launch day. */
export function LaunchCountdown() {
  // Null until mounted, so the server markup and first client paint match.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = now === null ? split(0).map(([, label]) => ["--", label]) : split(LAUNCH - now);

  return (
    <section className="launch-countdown shell" aria-labelledby="launch-countdown-title">
      <img src="/apps/glow-rummy.webp" alt="Glow Rummy app icon" width={88} height={88} />
      <div>
        <p className="eyebrow">Coming soon</p>
        <h2 id="launch-countdown-title">Glow Rummy</h2>
        <p>Scheduled for 4 January 2027, 8:00 AM IST. A catalog record will follow once there is a source to check. So far we have not verified an APK, a package name or an operator.</p>
      </div>
      <div className="launch-countdown-timer" role="timer" aria-label="Time until Glow Rummy launches">
        {units.map(([value, label]) => <span key={label}><b>{value.padStart(2, "0")}</b><small>{label}</small></span>)}
      </div>
    </section>
  );
}
