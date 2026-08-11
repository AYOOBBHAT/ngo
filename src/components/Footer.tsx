import Link from "next/link";
import { Logo } from "@/components/Logo";
import { contactPlaceholders, org, services } from "@/content/site";

const exploreLinks = [
  { label: "About", href: "/#about" },
  { label: "Our Work", href: "/#our-work" },
  { label: "Healthcare", href: "/#healthcare" },
  { label: "Get Involved", href: "/#get-involved" },
  { label: "Contact", href: "/#contact" },
  { label: "Privacy Policy", href: "/privacy" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-background-soft/70">
      <div className="container-site py-14 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr_1fr] lg:gap-12">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              A charitable trust based in {org.locationShort},
              offering healthcare, education and support for families who need
              it most.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-soft">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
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
              Our Work
            </h2>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.href}
                    className="text-sm text-foreground transition-colors hover:text-accent"
                  >
                    {service.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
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
