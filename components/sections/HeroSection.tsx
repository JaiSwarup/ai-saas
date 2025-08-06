import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

const HeroSection = () => {
  return (
    <section className="relative mx-auto max-w-6xl px-6 pt-24 text-center">
      <Reveal>
        <h1 className="text-4xl leading-tight tracking-normal md:text-6xl">
          AI-Powered Brand Intelligence for{" "}
          <span className="font-mono">Modern Advertising</span>
        </h1>
      </Reveal>
      <Reveal>
        <p className="mx-auto mt-6 max-w-4xl text-lg ">
          Transform your advertising strategy with ADmyBRAND AI Suite. Create
          compelling campaigns, optimize performance in real-time, and scale
          your brand with intelligent automation.
        </p>
      </Reveal>
      <Reveal>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="#cta"
            className="rounded-md bg-white px-6 py-3 text-base font-mono text-black hover:bg-gray-200 transition-colors "
          >
            Start Free Trial
          </Link>
          <Link
            href="#demo"
            className="rounded-md px-6 py-3 text-base font-mono hover:bg-white/10 transition-colors "
          >
            Watch Demo
          </Link>
        </div>
      </Reveal>

      {/* hero mockup */}
      <Reveal>
        <div className="relative mx-auto mt-20 max-w-6xl overflow-hidden rounded-2xl border border-white/10 shadow-glow">
          <Image
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/63fe2476-0344-437c-8a76-061567c16d68_1600w.jpg"
            alt="dashboard"
            width={1600}
            height={900}
            className="h-auto w-full object-cover"
          />
          <div className="absolute inset-0 opacity-10"></div>
        </div>
      </Reveal>
    </section>
  );
};

export default HeroSection;
