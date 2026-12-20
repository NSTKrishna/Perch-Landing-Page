"use client";

import { useEffect, useRef, useState } from "react";
import { KeyGlyph, keyNames, type KeyName } from "./keys";

// Perch's voice shortcut, as three keys that go down when the real ones do. Nothing is
// recorded and nothing listens: the keys only show themselves being pressed.

const KEYS: Array<{ name: KeyName; legend?: string }> = [
  { name: "control", legend: "control" },
  { name: "option", legend: "option" },
  { name: "v" },
];

function keyFor(event: KeyboardEvent): KeyName | null {
  if (event.key === "Control") return "control";
  if (event.key === "Alt") return "option";
  if (event.code === "KeyV") return "v";
  return null;
}

/** How long a tapped key stays down: long enough to reach the other two. */
const TAP_HOLD = 1600;
/** How long the keys stay lit after the whole shortcut has been pressed. */
const LIT_FOR = 3200;

export function VoiceKeys() {
  const [down, setDown] = useState<Record<string, boolean>>({});
  const [lit, setLit] = useState(false);
  const timers = useRef<Record<string, number>>({});

  const all = KEYS.every((key) => down[key.name]);

  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      const name = keyFor(event);
      if (name) setDown((current) => (current[name] ? current : { ...current, [name]: true }));
    };
    const lift = (event: KeyboardEvent) => {
      const name = keyFor(event);
      if (name) setDown((current) => ({ ...current, [name]: false }));
    };
    // Keys released while another window has the keyboard never report it.
    const clear = () => setDown({});
    window.addEventListener("keydown", press);
    window.addEventListener("keyup", lift);
    window.addEventListener("blur", clear);
    return () => {
      window.removeEventListener("keydown", press);
      window.removeEventListener("keyup", lift);
      window.removeEventListener("blur", clear);
    };
  }, []);

  useEffect(() => {
    if (!all) return;
    const on = window.setTimeout(() => setLit(true), 0);
    const off = window.setTimeout(() => setLit(false), LIT_FOR);
    return () => {
      window.clearTimeout(on);
      window.clearTimeout(off);
    };
  }, [all]);

  useEffect(() => {
    const pending = timers.current;
    return () => Object.values(pending).forEach((id) => window.clearTimeout(id));
  }, []);

  const tap = (name: KeyName) => {
    window.clearTimeout(timers.current[name]);
    setDown((current) => ({ ...current, [name]: true }));
    timers.current[name] = window.setTimeout(
      () => setDown((current) => ({ ...current, [name]: false })),
      TAP_HOLD,
    );
  };

  return (
    <div>
      <div className="flex max-w-[19.5rem] gap-3">
        {KEYS.map((key) => (
          <button
            key={key.name}
            type="button"
            onClick={() => tap(key.name)}
            data-down={Boolean(down[key.name])}
            data-lit={lit}
            aria-label={`${keyNames[key.name]} key`}
            aria-pressed={Boolean(down[key.name])}
            className="keycap relative aspect-square min-w-0 flex-1"
          >
            {key.name === "v" ? (
              <span className="text-[1.875rem] font-medium tracking-[-0.02em]">V</span>
            ) : (
              <>
                <KeyGlyph name={key.name} className="absolute right-[13%] top-[13%] text-[1.1875rem]" />
                <span className="absolute bottom-[13%] left-[13%] text-[0.8125rem] font-medium tracking-[-0.01em]">
                  {key.legend}
                </span>
              </>
            )}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="type-small mt-5 font-medium text-ink/70">
        {lit ? "That’s it. With Perch running, the notch would be listening." : "Go on, press them."}
      </p>
    </div>
  );
}
