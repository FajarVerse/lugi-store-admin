import { useState } from "react";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "./ui/sidebar";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";

interface SidebarMenuList {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

export interface SidebarMenuDropdownProps {
  children: React.ReactNode;
  mainHref?: string;
  subMenuList?: SidebarMenuList[];
}

const SidebarMenuDropdown = ({
  children,
  mainHref,
  subMenuList,
}: SidebarMenuDropdownProps) => {
  return (
    <Collapsible className="group/collapsible">
      <CollapsibleTrigger asChild>
        <SidebarMenuItem>
          <SidebarMenuButton
            className="font-jakarta font-medium text-base py-5 text-sidebar-foreground hover:font-bold hover:bg-orange hover:text-sidebar-accent active:bg-orange active:text-sidebar-accent data-[state=open]:bg-orange! data-[state=open]:text-sidebar-accent! mb-1 transition-all duration-150 ease-in-out"
            asChild={!mainHref && false}
          >
            {subMenuList ? (
              <div className="w-full flex justify-between items-center">
                {children}
                <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
              </div>
            ) : (
              <Link href={mainHref || "#"}>{children}</Link>
            )}
          </SidebarMenuButton>
        </SidebarMenuItem>
      </CollapsibleTrigger>
      {subMenuList && (
        <CollapsibleContent className="py-1">
          <SidebarMenuSub>
            {subMenuList.map((item, index) => (
              <SidebarMenuSubItem key={index}>
                <SidebarMenuSubButton
                  asChild
                  className="font-jakarta font-medium text-sidebar-foreground py-5 hover:bg-orange hover:text-sidebar-accent transition-all duration-150 ease-in-out"
                >
                  <Link href={item.href}>{item.label}</Link>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      )}
    </Collapsible>
  );
};

export default SidebarMenuDropdown;
