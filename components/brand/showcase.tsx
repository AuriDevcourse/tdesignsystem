"use client";

import * as React from "react";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge, StatusBadge, Tag } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Segmented } from "@/components/ui/segmented";

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-card p-6">
      <p className="mb-5 text-xs font-semibold uppercase tracking-wider text-muted">
        {label}
      </p>
      {children}
    </div>
  );
}

export function ComponentShowcase() {
  const [checked, setChecked] = React.useState(true);
  const [seg, setSeg] = React.useState("day1");

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Buttons */}
      <Block label="Buttons · always pills">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Get Tickets</Button>
          <Button variant="outline">Become a Partner</Button>
          <Button variant="red">Apply Now</Button>
          <Button variant="ghost">Ghost</Button>
          <Button size="icon" variant="dark" aria-label="Next">
            <ArrowRight strokeWidth={1.5} />
          </Button>
        </div>
        <p className="mt-4 text-sm text-muted">
          White pill leads, outline seconds, red for emphasis. Buttons are the
          only fully-rounded element.
        </p>
      </Block>

      {/* Badges */}
      <Block label="Labels & status · rounded squares">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="red">Sold out</Badge>
          <Badge variant="chip">2-Day Pass</Badge>
          <Badge variant="outline">Workshop</Badge>
          <StatusBadge tone="success">Applications are open</StatusBadge>
          <Tag tone="teal">Exhibit</Tag>
          <Tag tone="red">Pitch</Tag>
        </div>
        <p className="mt-4 text-sm text-muted">
          Labels and status badges are squares with 8px rounded corners, never
          pills. Status dots are the only place the functional green/teal
          appear.
        </p>
      </Block>

      {/* Card */}
      <Block label="Card">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge variant="chip">Keynote</Badge>
              <span className="text-xs text-gray-500">Main Stage</span>
            </div>
            <CardTitle>Building the Nordic AI ecosystem</CardTitle>
            <CardDescription>
              How founders, investors and policymakers are shaping the next decade of
              European tech.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-4 text-red" strokeWidth={1.5} /> Aug 26
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-red" strokeWidth={1.5} /> Copenhagen
              </span>
            </div>
          </CardContent>
          <CardFooter>
            <Button size="sm">
              View session <ArrowRight strokeWidth={1.5} />
            </Button>
          </CardFooter>
        </Card>
      </Block>

      {/* Form bits */}
      <Block label="Form elements">
        <div className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="demo-email" className="text-sm font-medium">
              Email
            </label>
            <Input id="demo-email" type="email" placeholder="Enter your email address" />
          </div>
          <label className="flex items-center gap-3 text-sm">
            <Checkbox
              checked={checked}
              onCheckedChange={(v) => setChecked(v === true)}
            />
            Keep me updated about TechBBQ 2026
          </label>
          <Segmented
            aria-label="Choose day"
            value={seg}
            onValueChange={setSeg}
            options={[
              { label: "Day 1", value: "day1" },
              { label: "Day 2", value: "day2" },
              { label: "Both", value: "both" },
              { label: "Past", value: "past", disabled: true },
            ]}
          />
          <p className="text-sm text-muted">
            Inputs are 50px tall with 8px rounded corners and a 40% hairline,
            not pills.
          </p>
        </div>
      </Block>
    </div>
  );
}
