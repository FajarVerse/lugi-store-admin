import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { SidebarTrigger } from "@/components/ui/sidebar";

const HeaderNav = () => {
  return (
    <header className="w-full relative">
      <div className="py-5 px-5 absolute top-0 left-0 right-0 z-50 bg-background flex items-center gap-5">
        <SidebarTrigger />
        <div className="w-full flex justify-between items-center pr-5">
          <h3 className="font-jakarta text-lg font-semibold">Dashboard</h3>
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
  );
};

export default HeaderNav;
