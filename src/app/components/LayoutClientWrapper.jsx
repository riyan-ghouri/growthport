'use client';

import { usePathname } from "next/navigation";
import SidebarWrapper from "./SidebarWrapper";

export default function LayoutClientWrapper({ children }) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/login" || pathname ==="/" || pathname === "/register";

  return (
    <main className="flex-1 min-h-full bg-gray-50 flex">
      {!isAuthPage && <SidebarWrapper />}
      <div className={`flex-1 ${!isAuthPage ? "p-6" : ""}`}>
        {children}
      </div>
    </main>
  );
}
