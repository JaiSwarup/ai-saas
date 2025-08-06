import React from "react";
import { Footer, Header } from "@/components/layout";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {/* Gradient/blur blobs background */}
      <div
        aria-hidden="true"
        className="pointer-events-none w-screen h-full max-h-full overflow-hidden"
      >
        {/* first */}
        <div className="absolute top-[5%] left-[5%] h-[50vh] w-[30vw] rounded-full bg-brand-500 opacity-20 blur-3xl" />
        <div className="absolute top-[40%] right-[5%] h-[50vh] w-[30vw] rounded-full bg-fuchsia-500 opacity-20 blur-3xl" />
        <div className="absolute top-[75%] left-[10%] h-[50vh] w-[30vw] rounded-full bg-emerald-500 opacity-20 blur-3xl" />

        {/* second */}
        <div className="absolute top-[-10%] left-[-5%] h-[45vh] w-[25vw] rounded-full bg-brand-500 opacity-20 blur-3xl" />
        <div className="absolute top-[33%] right-[-8%] h-[40vh] w-[20vw] rounded-full bg-fuchsia-500 opacity-20 blur-3xl" />
        <div className="absolute bottom-[5%] left-[50%] h-[40vh] w-[20vw] -translate-x-1/2 rounded-full bg-emerald-500 opacity-20 blur-3xl" />

        {/* additional blobs for full coverage */}
        <div className="absolute top-[15%] right-[15%] h-[35vh] w-[10vw] rounded-full bg-blue-500 opacity-20 blur-3xl" />
        <div className="absolute top-[60%] right-[25%] h-[45vh] w-[25vw] rounded-full bg-purple-500 opacity-15 blur-3xl" />
        <div className="absolute top-[85%] right-[10%] h-[40vh] w-[20vw] rounded-full bg-cyan-500 opacity-20 blur-3xl" />
      </div>
      {children}
      <Footer />
    </>
  );
}
