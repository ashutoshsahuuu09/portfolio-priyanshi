"use client";

import { useEffect, useRef, useState } from "react";
import { HexDump, Window } from "./art";

const steps = [
  {
    title: "Identify the system",
    text: "A memory image is a copy of what a computer was holding in RAM. I start by working out which operating system it came from, because the rest of the analysis depends on it.",
    panel: (
      <Window title="Memory image">
        <HexDump />
      </Window>
    ),
  },
  {
    title: "Find the users",
    text: "Next I look for the user accounts that show up in memory, so activity can be tied to an account.",
    panel: (
      <Window title="Users">
        <div className="users">
          {[62, 44, 54, 38].map((w, i) => (
            <div key={w} data-hit={i === 1}>
              <i />
              <span><b style={{ width: `${w}%` }} /><b style={{ width: `${w - 20}%` }} /></span>
            </div>
          ))}
        </div>
      </Window>
    ),
  },
  {
    title: "Rebuild the timeline",
    text: "Then I put system events in order, to see what happened and when.",
    panel: (
      <Window title="Timeline">
        <div className="events">
          {[8, 21, 27, 46, 52, 57, 78, 90].map((x, i) => (
            <i key={x} data-hit={i > 2 && i < 6} style={{ left: `${x}%`, height: `${26 + ((i * 37) % 44)}%` }} />
          ))}
        </div>
      </Window>
    ),
  },
  {
    title: "Write the report",
    text: "Everything goes into a structured forensic report that someone else can follow and check.",
    panel: (
      <Window title="Report">
        <div className="page">
          {[46, 0, 92, 88, 70, 0, 34, 94, 90, 58].map((w, i) => (
            <b key={i} data-head={i === 0 || i === 6} style={{ width: `${w}%` }} />
          ))}
        </div>
      </Window>
    ),
  },
];

export function Investigation() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = [...list.current!.children];
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive(items.indexOf(hit.target));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="inv">
      <ol className="steps" ref={list}>
        {steps.map((step, i) => (
          <li key={step.title} data-active={i === active}>
            <div>
              <span className="step-n" aria-hidden="true">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
            <div className="step-panel" aria-hidden="true">{step.panel}</div>
          </li>
        ))}
      </ol>
      <div className="stage" aria-hidden="true">
        {steps.map((step, i) => (
          <div key={step.title} data-active={i === active}>{step.panel}</div>
        ))}
      </div>
    </div>
  );
}
