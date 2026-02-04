import SidebarMenuDropdown from "@/components/sidebar-menu-dropdown";
import { SidebarContent, SidebarMenu } from "@/components/ui/sidebar";
import { Boxes, CircleDollarSign, Package, UsersRound } from "lucide-react";

const Menu = () => {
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
    <SidebarContent className=" p-4">
      <SidebarMenu>
        {listMenuDropdown.map((menu, index) => (
          <SidebarMenuDropdown key={index} subMenuList={menu.subMenuList}>
            {menu.children}
          </SidebarMenuDropdown>
        ))}
      </SidebarMenu>
    </SidebarContent>
  );
};

export default Menu;
