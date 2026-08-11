import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { contactPlaceholders, org } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${org.name}.`,
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16 md:pt-28 md:pb-24">
        <article className="container-site max-w-3xl">
          <p className="eyebrow mb-4">Legal</p>
          <h1 className="font-display text-4xl tracking-tight text-foreground sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-muted-soft">
            {/* Editable legal review placeholder */}
            Last updated: [ADD DATE] — this page is a public-facing draft for
            review by the foundation before formal adoption.
          </p>

          <div className="mt-10 space-y-8 text-base leading-relaxed text-muted">
            <section>
              <h2 className="font-display text-2xl tracking-tight text-foreground">
                Who we are
              </h2>
              <p className="mt-3">
                {org.name} is a charitable trust based in {org.location}. This
                website provides information about the foundation and ways to get
                in touch.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-tight text-foreground">
                Information we may collect
              </h2>
              <p className="mt-3">
                If you use the contact form, you may provide your name, email,
                phone number, and message. Until a backend email or CRM service
                is connected, form submissions are validated in the browser and
                are not transmitted to a server by this website.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-tight text-foreground">
                How we use information
              </h2>
              <p className="mt-3">
                When messaging is enabled, contact details will be used only to
                respond to enquiries and administer foundation communications.
                We do not sell personal information.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-tight text-foreground">
                Registration documents
              </h2>
              <p className="mt-3">
                Official trust registration materials may contain sensitive
                personal data. That information is not published on this website.
                See{" "}
                <Link href="/documents" className="font-medium text-accent hover:underline">
                  Documents &amp; Transparency
                </Link>{" "}
                for the public-safe summary.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-tight text-foreground">
                Contact
              </h2>
              <p className="mt-3">
                For privacy questions, contact the foundation at{" "}
                <span className="placeholder-field">
                  {contactPlaceholders.email}
                </span>{" "}
                or{" "}
                <span className="placeholder-field">
                  {contactPlaceholders.phone}
                </span>
                .
              </p>
            </section>
          </div>

          <p className="mt-12">
            <Link href="/" className="text-sm font-semibold text-accent hover:underline">
              ← Back to home
            </Link>
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
