"use client";
import { Sparkles, Twitter, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";

const Footer = () => {
  return (
    <footer className="mx-auto mt-32 max-w-6xl px-6 pb-20 pt-16 text-sm text-muted-foreground">
      <div className="grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <Link
            href="#"
            className="flex items-center gap-2 text-base tracking-tight "
          >
            <Sparkles className="inline-block h-5 w-5" />
            {siteConfig.title}
          </Link>
          <p className="mt-4 max-w-xs ">
            AI-powered advertising intelligence that transforms campaigns,
            optimizes performance, and scales your brand with intelligent
            automation.
          </p>
        </div>

        <div>
          <h4 className="font-medium ">Product</h4>
          <ul className="mt-4 space-y-2">
            <li>
              <Link
                href="#features"
                className="hover:opacity-80 transition-opacity "
              >
                AI Features
              </Link>
            </li>
            <li>
              <Link
                href="#templates"
                className="hover:opacity-80 transition-opacity "
              >
                Solutions
              </Link>
            </li>
            <li>
              <Link
                href="#pricing"
                className="hover:opacity-80 transition-opacity "
              >
                Pricing
              </Link>
            </li>
            <li>
              <Link
                href="#demo"
                className="hover:opacity-80 transition-opacity "
              >
                Demo
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-medium ">Company</h4>
          <ul className="mt-4 space-y-2">
            <li>
              <Link href="#" className="hover:opacity-80 transition-opacity ">
                About
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:opacity-80 transition-opacity ">
                Blog
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:opacity-80 transition-opacity ">
                Careers
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:opacity-80 transition-opacity ">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-medium ">Legal</h4>
          <ul className="mt-4 space-y-2">
            <li>
              <Link href="#" className="hover:opacity-80 transition-opacity ">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:opacity-80 transition-opacity ">
                Terms
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:opacity-80 transition-opacity ">
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t pt-8 md:flex-row md:items-center">
        <p className="">
          © <span id="year"></span> {siteConfig.title}. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <Link
            href="#"
            className="hover:opacity-80 transition-opacity"
            aria-label="Twitter"
          >
            <Twitter className="h-4 w-4" />
          </Link>
          <Link
            href="#"
            className="hover:opacity-80 transition-opacity"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </Link>
          <Link
            href="#"
            className="hover:opacity-80 transition-opacity"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
