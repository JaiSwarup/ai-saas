"use client";
import { Sidebar } from "@/components/dashboard";
import { useState } from "react";
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarSelected, setSidebarSelected] = useState("trending-up");
  return (
    <>
      {" "}
      <Sidebar
        selectedItem={sidebarSelected}
        onItemSelect={setSidebarSelected}
      />
      {children}
    </>
  );
}
