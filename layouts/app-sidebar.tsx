import { Sidebar } from "@/components/ui/sidebar";
import Footer from "./sidebar/footer";
import Header from "./sidebar/header";
import Menu from "./sidebar/menu";

const AppSidebar = () => {
  return (
    <Sidebar>
      <Header />
      <Menu />
      <Footer />
    </Sidebar>
  );
};

export default AppSidebar;
