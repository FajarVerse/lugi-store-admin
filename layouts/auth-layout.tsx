"use client";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "./app-sidebar";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <main className=" w-full">
          <header className="w-full relative">
            <div className="py-5 px-5 absolute top-0 left-0 right-0 z-50 bg-background flex items-center gap-5">
              <SidebarTrigger />
              <div className="w-full flex justify-between items-center pr-5">
                <h3 className="font-jakarta text-lg font-semibold">
                  Dashboard
                </h3>
                <div className="w-auto h-auto flex gap-5">
                  <AnimatedThemeToggler duration={500} />
                  <div className="w-0.5 h-8 bg-foreground/40"></div>
                  <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>CN</AvatarFallback>
                    <AvatarBadge className="bg-green-600 dark:bg-green-800" />
                  </Avatar>
                </div>
              </div>
            </div>
          </header>

          {children}
        </main>
      </SidebarProvider>
    </>
  );
};

export default AuthLayout;
