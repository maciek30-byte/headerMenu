import { MobileHeader } from "./MobileHeader.tsx";
import { DesktopHeader } from "./DesktopHeader.tsx";

export const Header = () => {
  return (
    <>
      <DesktopHeader />
      <MobileHeader />
    </>
  );
};
