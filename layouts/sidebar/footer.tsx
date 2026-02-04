import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { LogOut } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <SidebarFooter className="px-4 pb-7">
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            className=" hover:bg-destructive py-5 text-destructive hover:text-sidebar-accent transition-all duration-150 ease-in-out"
          >
            <Link
              href={"#"}
              className="flex justify-between items-center font-jakarta font-semibold text-lg hover:font-bold"
            >
              <span>Logout</span>
              <LogOut />
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  );
};

export default Footer;
