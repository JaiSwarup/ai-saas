"use client";
import { Sparkles, Menu } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { motion } from "motion/react";
import { useHeaderScroll } from "@/hooks";
import { cn } from "@/lib/utils";

const Header = () => {
  const { onTop } = useHeaderScroll();
  return (
    <motion.header
      className={cn(
        "sticky top-0 z-100 w-full transition-all",
        !onTop && "top-2"
      )}
      id="header"
    >
      <div
        className={cn(
          "flex mx-auto max-w-7xl items-center rounded-lg justify-between px-6 py-4 transition-[max-width] duration-300 ease-out",
          !onTop && "max-w-6xl glass-dark mx-auto"
        )}
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight "
        >
          <Sparkles className="inline-block h-5 w-5" />
          {siteConfig.title}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden text-sm md:flex md:gap-8">
          <Link
            href="/#features"
            className="hover:opacity-80 transition-opacity "
          >
            AI Features
          </Link>
          <Link
            href="/#templates"
            className="hover:opacity-80 transition-opacity "
          >
            Solutions
          </Link>
          <Link href="/#demo" className="hover:opacity-80 transition-opacity ">
            Demo
          </Link>
          <Link
            href="/#pricing"
            className="hover:opacity-80 transition-opacity "
          >
            Pricing
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex md:items-center md:gap-4">
          <Link
            href="/auth"
            className="text-sm hover:opacity-80 transition-opacity "
          >
            Sign in
          </Link>
          <Link
            href="/auth"
            className={cn(
              "rounded-md font-mono px-4 py-2 border text-sm text-black hover:bg-white/90 transition-colors",
              onTop ? "glass" : "bg-white"
            )}
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          id="menuBtn"
          aria-label="Toggle mobile menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobileMenu"
        className="hidden border-t bg-black/90 backdrop-blur-sm md:hidden"
      >
        <nav className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex flex-col gap-4">
            <Link
              href="/#features"
              className="text-sm hover:opacity-80 transition-opacity "
            >
              AI Features
            </Link>
            <Link
              href="/#templates"
              className="text-sm hover:opacity-80 transition-opacity "
            >
              Solutions
            </Link>
            <Link
              href="/#demo"
              className="text-sm hover:opacity-80 transition-opacity "
            >
              Demo
            </Link>
            <Link
              href="/#pricing"
              className="text-sm hover:opacity-80 transition-opacity "
            >
              Pricing
            </Link>
            <hr className="border-white/10" />
            <Link
              href="/auth"
              className="text-sm hover:opacity-80 transition-opacity "
            >
              Sign in
            </Link>
            <Link
              href="/auth"
              className="rounded-md bg-white px-4 py-2 text-center text-sm text-black hover:bg-white/90 transition-colors "
            >
              Start Free Trial
            </Link>
          </div>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;
