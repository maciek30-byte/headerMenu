import { type ComponentType } from "react";

interface MenuItemProps {
  label: string;
  icon: ComponentType<{ className?: string }>;
}

export const MenuItem = ({ label, icon: Icon }: MenuItemProps) => {
  return (
    <div className="
        flex items-center justify-center
        h-6 md:h-7 lg:h-8
        cursor-pointer group
        gap-1 md:gap-2 lg:gap-3
    ">
      <div className="
          flex items-center justify-center
          w-5 h-5
          shrink-0
          [&_svg_path]:transition-colors [&_svg_path]:duration-300 [&_svg_path]:fill-white group-hover:[&_svg_path]:fill-[#FDB35E]
      ">
        <Icon className="
            w-5 h-5
        " />
      </div>
      <span className="
          text-body-bold lg:text-xs
          whitespace-nowrap
          text-white group-hover:text-[#FDB35E]
          transition-colors duration-300
      ">
        {label}
      </span>
    </div>
  );
};
