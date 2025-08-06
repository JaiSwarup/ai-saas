import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login • AdMyBrand AI Suite",
  description: "Login to your account to continue",
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
