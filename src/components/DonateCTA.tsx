import { SectionReveal } from "@/components/motion/SectionReveal";
import { Button } from "@/components/ui/Button";

export function DonateCTA() {
  return (
    <SectionReveal
      as="section"
      id="donate"
      className="scroll-mt-24 pb-8 md:pb-4"
      aria-labelledby="donate-heading"
    >
      <div className="container-site">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-foreground px-7 py-10 text-white sm:px-10 md:px-14 md:py-14">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/55">
              Support the foundation
            </p>
            <h2
              id="donate-heading"
              className="mt-4 font-display text-3xl tracking-tight sm:text-4xl lg:text-[2.85rem] lg:leading-[1.15]"
            >
              Your support can help someone take the next step.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              Whether it helps a child continue their education, supports a
              family through hardship, or assists someone facing a serious health
              challenge, every contribution can help strengthen our community.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href="/#contact"
                size="lg"
                className="bg-white text-foreground hover:bg-white/90"
              >
                Support Our Work
              </Button>
              <Button
                href="/#contact"
                variant="outline"
                size="lg"
                className="border-white/25 text-white hover:bg-white/10 hover:border-white/40"
              >
                Contact Us
              </Button>
            </div>

            <p
              className="mx-auto mt-8 max-w-lg rounded-2xl border border-dashed border-white/20 bg-white/[0.04] px-4 py-3 text-xs leading-relaxed text-white/55"
              data-cms-placeholder="true"
            >
              Donation account / payment gateway details: [ADD OFFICIAL DONATION
              DETAILS]. Until payment information is supplied, please contact the
              foundation to support our work.
            </p>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
