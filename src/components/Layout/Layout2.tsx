import { Header } from "../Header/Header.tsx";
import { MenuBar } from "../MenuBar/MenuBar.tsx";
import SmallScreenOverlay from "../NotSupported/SmallScreenOverlay.tsx";
import { DebugComponent } from "../Debug/DebugComponent.tsx";

export const Layout2 = () => {
  return (
    <div
      className="
          fixed inset-0
          min-h-screen w-screen
          bg-cover bg-center bg-fixed
          overflow-x-hidden
      "
      style={{ backgroundImage: "url('src/assets/img.png')" }}
    >
      <Header />
      <MenuBar />
      <SmallScreenOverlay/>
      <DebugComponent />
    </div>
  );
};
