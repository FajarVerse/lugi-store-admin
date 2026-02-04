"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "./app-sidebar";
import HeaderNav from "./header-nav";
import Layout from "./layout";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main>
      <SidebarProvider>
        <AppSidebar />
        <main className="w-full">
          <HeaderNav />
          <Layout>{children}</Layout>
        </main>
      </SidebarProvider>
    </main>
  );
};

export default AuthLayout;
