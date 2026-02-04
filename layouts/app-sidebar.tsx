import SidebarMenuDropdown, {
  SidebarMenuDropdownProps,
} from "@/components/sidebar-menu-dropdown";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import {
  Boxes,
  ChevronDown,
  CircleDollarSign,
  LogOut,
  Package,
  Plus,
  ShoppingBag,
  UsersRound,
} from "lucide-react";
import Link from "next/link";
import { title } from "process";
import { useState } from "react";

const AppSidebar = () => {
  const [open, setOpen] = useState(false);

  const listMenuDropdown: SidebarMenuDropdownProps[] = [
    {
      children: (
        <span className="flex gap-2 items-center">
          <Package className="size-5.5" />
          Product
        </span>
      ),
      subMenuList: [
        {
          href: "",
          label: "Product List",
        },
        {
          href: "",
          label: "Add Product",
        },
        {
          href: "",
          label: "Update Product",
        },
      ],
    },
    {
      children: (
        <span className="flex gap-2 items-center">
          <Boxes className="size-5.5" />
          Category
        </span>
      ),
      subMenuList: [
        {
          href: "",
          label: "Category List",
        },
        {
          href: "",
          label: "Add Category",
        },
        {
          href: "",
          label: "Update Category",
        },
      ],
    },
    {
      children: (
        <span className="flex gap-2 items-center">
          <CircleDollarSign className="size-5.5" />
          Order
        </span>
      ),
      mainHref: "",
    },
    {
      children: (
        <span className="flex gap-2 items-center">
          <UsersRound className="size-5.5" />
          User
        </span>
      ),
      mainHref: "",
    },
  ];

  return (
    <Sidebar className="">
      <SidebarHeader className="py-4 px-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="flex items-center gap-3 h-auto hover:bg-transparent">
              <div className="p-1 bg-orange rounded-md">
                <ShoppingBag className="text-white size-5.5" />
              </div>
              <h1 className="font-jakarta font-extrabold text-2xl">
                LUGI STORE
              </h1>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className=" p-4">
        <SidebarMenu>
          {listMenuDropdown.map((menu, index) => (
            <SidebarMenuDropdown key={index} subMenuList={menu.subMenuList}>
              {menu.children}
            </SidebarMenuDropdown>
          ))}
        </SidebarMenu>
      </SidebarContent>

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
    </Sidebar>
  );
};

export default AppSidebar;
