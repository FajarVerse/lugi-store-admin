import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { ShoppingBag } from "lucide-react";

const Header = () => {
  return (
    <SidebarHeader className="py-4 px-4">
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton className="flex items-center gap-3 h-auto hover:bg-transparent">
            <div className="p-1 bg-orange rounded-md">
              <ShoppingBag className="text-white size-5.5" />
            </div>
            <h1 className="font-jakarta font-extrabold text-2xl">LUGI STORE</h1>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  );
};

export default Header;
