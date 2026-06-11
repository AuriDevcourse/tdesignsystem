import { AtSign, Globe, Mail } from "lucide-react";

const COLS = [
  { title: "Event", links: ["Program", "Speakers", "Tickets", "Venue"] },
  { title: "Community", links: ["Partners", "Startups", "Investors", "Volunteer"] },
  { title: "Company", links: ["About", "Press", "Contact", "Careers"] },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-ink text-surface">
      <div className="wrap py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/techbbq-logo.svg"
              alt="TechBBQ"
              className="h-7 w-auto"
              width={92}
              height={42}
            />
            <p className="mt-3 max-w-xs text-sm text-gray-300">
              The Nordic tech community gathering, every September in Copenhagen.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { Icon: AtSign, label: "LinkedIn" },
                { Icon: Globe, label: "Website" },
                { Icon: Mail, label: "Newsletter" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-surface transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-red outline-none"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-gray-300">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-gray-300 transition-colors hover:text-surface"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} TechBBQ. All rights reserved.</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-surface">Privacy</a>
            <a href="#" className="hover:text-surface">Terms</a>
            <a href="#" className="hover:text-surface">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
