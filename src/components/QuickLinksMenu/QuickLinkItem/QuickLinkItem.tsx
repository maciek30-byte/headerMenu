import { NotificationBadge } from "../NotificationBadge/NotificationBadge";
import type { ReactNode } from "react";

interface QuickLinkItemProps {
  icon: ReactNode;
  onClick?: () => void;
  hasNotification?: boolean;
}

export const QuickLinkItem = ({
  icon,
  onClick,
  hasNotification,
}: QuickLinkItemProps) => {
  return (
    <div className="
        relative
        w-[50px] h-[50px]
    ">
      <button
        className="
            flex items-center justify-center
            w-[50px] h-[50px]
            bg-surface-primary hover:bg-surface-tertiary
            rounded border-0
            cursor-pointer
            transition-colors duration-200
        "
        onClick={onClick}
      >
        <div className="
            flex items-center justify-center
            w-5 h-5
            text-primary
        ">
          {icon}
        </div>
      </button>
      {hasNotification ? <NotificationBadge count={2} /> : null}
    </div>
  );
};
