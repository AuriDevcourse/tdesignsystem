"use client";

import * as React from "react";
import { Segmented } from "@/components/ui/segmented";

const TABS = [
  {
    value: "startups",
    label: "Startups",
    title: "A launchpad for founders",
    body: "From first pitch to Series A — exhibit in the startup village, meet investors, and join a year-round founder community.",
  },
  {
    value: "investors",
    label: "Investors",
    title: "Deal flow, curated",
    body: "Meet vetted Nordic startups, join curated matchmaking, and get a front-row seat to the next generation of European tech.",
  },
  {
    value: "corporates",
    label: "Corporates",
    title: "Innovate with the ecosystem",
    body: "Partner on challenges, scout talent and technology, and put your brand at the centre of the Nordic innovation community.",
  },
  {
    value: "community",
    label: "Community",
    title: "All year long",
    body: "TechBBQ isn't just two days in September — it's meetups, programmes and connections that run through the whole year.",
  },
];

export function Ecosystem() {
  const [tab, setTab] = React.useState("startups");
  const active = TABS.find((t) => t.value === tab) ?? TABS[0];

  return (
    <div>
      <Segmented
        aria-label="Ecosystem audience"
        value={tab}
        onValueChange={setTab}
        options={TABS.map((t) => ({ label: t.label, value: t.value }))}
      />
      <div className="mt-8 grid items-center gap-8 rounded-2xl border border-border bg-card p-8 md:grid-cols-2 md:p-12">
        <div>
          <h3 className="text-2xl font-bold sm:text-3xl">{active.title}</h3>
          <p className="mt-4 leading-relaxed text-muted">{active.body}</p>
        </div>
        <div className="bg-tbbq-gradient relative aspect-[4/3] overflow-hidden rounded-xl opacity-90">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent" />
        </div>
      </div>
    </div>
  );
}
