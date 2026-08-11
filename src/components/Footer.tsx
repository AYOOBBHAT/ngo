import Link from "next/link";
import { Logo } from "@/components/Logo";
import { contactPlaceholders, navLinks, org } from "@/content/site";

const footerLinks = [
  ...navLinks.filter((l) => l.label !== "Home"),
  { label: "Privacy Policy", href: "/privacy" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-background-soft/70">
      <div className="container-site py-14 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              A charitable health foundation based in {org.locationShort},
              working to support healthcare and community wellbeing with
              compassion and dignity.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-soft">
                Explore
              </h2>
              <ul className="mt-4 space-y-2.5">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-soft">
                Connect
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                <li>
                  <span className="placeholder-field">
                    {contactPlaceholders.social.facebook}
                  </span>
                </li>
                <li>
                  <span className="placeholder-field">
                    {contactPlaceholders.social.instagram}
                  </span>
                </li>
                <li>
                  <span className="placeholder-field">
                    {contactPlaceholders.social.twitter}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-8 text-xs text-muted-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {org.name}. All rights reserved.
          </p>
          <p>Kupwara, Jammu &amp; Kashmir, India</p>
        </div>
      </div>
    </footer>
  );
}
