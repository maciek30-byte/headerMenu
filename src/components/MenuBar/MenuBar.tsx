import { DesktopMenuBar } from "./DesktopMenuBar.tsx";
import { MobileMenuBar } from "./MobileMenuBar.tsx";

export const MenuBar = () => {
  return (
    <>
      <DesktopMenuBar />
      <MobileMenuBar/>
    </>
  );
};
