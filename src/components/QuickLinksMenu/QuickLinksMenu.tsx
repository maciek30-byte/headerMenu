import ShoppingCartIcon from "../../assets/icons/headerIcons/shoppingTrolley.svg?react";
import SettingsIcon from "../../assets/icons/headerIcons/settings.svg?react";
import NotificationIcon from "../../assets/icons/headerIcons/activeNotificationBell.svg?react";
import { QuickLinkItem } from "./QuickLinkItem/QuickLinkItem";

export const QuickLinksMenu = () => {
  return (
    <div className="
        inline-flex items-center
        gap-3
    ">
      <QuickLinkItem icon={<ShoppingCartIcon />} hasNotification />
      <QuickLinkItem icon={<SettingsIcon />} />
      <QuickLinkItem icon={<NotificationIcon />} />
    </div>
  );
};
