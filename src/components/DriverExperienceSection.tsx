import { Link } from "react-router-dom";
import { Check } from "lucide-react";

/**
 * Driver-facing capabilities that apply across the Distribution Partner
 * products rather than being products in their own right. Shared so One Tap
 * and post-paid read identically wherever they appear, and so the qualified
 * partner caveat on post-paid cannot drift between pages.
 */

export type DriverCapability = "one-tap" | "post-paid";

const capabilities: Record<DriverCapability, {
  title: string;
  lead: string;
  points: string[];
  href: string;
  linkLabel: string;
}> = {
  "one-tap": {
    title: "One Tap Charge",
    lead: "Plug in, press start, done.",
    points: [
      "No app to download, no account to create, no card to find",
      "The driver is identified before they reach the charger, over OCPI",
      "Runs inside your product, under your brand",
    ],
    href: "/blog/one-tap-ev-charging",
    linkLabel: "Why one tap works →",
  },
  "post-paid": {
    title: "Post-Paid Charging",
    lead: "No hold on the driver's card.",
    points: [
      "Drivers pay afterwards for exactly what they used",
      "No pre-authorisation, no reserved funds, no waiting for money to come back",
      "Charging Partners are paid on any session with a successful CDR",
      "Available to qualified Distribution Partners",
    ],
    href: "/blog/post-paid-ev-charging",
    linkLabel: "How post-paid settles →",
  },
};

interface DriverExperienceSectionProps {
  /** Which capabilities to show, in order. */
  items?: DriverCapability[];
  title?: string;
  description?: string;
}

const DriverExperienceSection = ({
  items = ["one-tap", "post-paid"],
  title = "What the Driver Actually Does",
  description = "The session is the product. These are the two things that decide whether it feels like part of your app or a detour into someone else's.",
}: DriverExperienceSectionProps) => (
  <section className="py-20 md:py-28">
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <h2 className="mb-4 text-center text-3xl font-light tracking-tight text-foreground md:text-4xl">{title}</h2>
      <p className="mx-auto mb-12 max-w-3xl text-center text-lg font-light leading-relaxed text-muted-foreground">{description}</p>
      <div className={`grid gap-10 ${items.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-2xl"}`}>
        {items.map((key) => {
          const item = capabilities[key];
          return (
            <div key={key} className="border-t border-border pt-6">
              <h3 className="mb-2 text-xl font-light text-foreground">{item.title}</h3>
              <p className="mb-5 text-lg font-light leading-relaxed text-foreground">{item.lead}</p>
              <ul className="mb-6 space-y-3">
                {item.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
                    <span className="font-light leading-relaxed text-foreground">{point}</span>
                  </li>
                ))}
              </ul>
              <Link to={item.href} className="text-primary underline hover:no-underline">{item.linkLabel}</Link>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default DriverExperienceSection;
