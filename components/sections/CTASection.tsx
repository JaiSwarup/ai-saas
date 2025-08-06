import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

const CTASection = () => {
  return (
    <section id="cta" className="mx-auto mt-40 max-w-6xl px-6">
      <Reveal>
        <div className="glass relative overflow-hidden rounded-3xl px-10 py-16 text-center md:px-20">
          <h2 className="text-3xl tracking-tight md:text-4xl  font-medium">
            Ready to transform your advertising?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground ">
            Join 500+ marketing teams using AI to optimize campaigns and drive
            exceptional ROI.
          </p>
          <Link
            href="#"
            className="mt-8 inline-block rounded-md bg-white px-8 py-3 text-sm font-semibold text-black hover:bg-gray-200 transition-colors "
          >
            Start Free Trial
          </Link>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-500 opacity-20 blur-3xl"
          ></div>
        </div>
      </Reveal>
    </section>
  );
};

export default CTASection;
