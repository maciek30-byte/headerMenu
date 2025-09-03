import FullMenuIcon from "../../assets/icons/headerIcons/fullMenu.svg?react";

export const MonsterMenu = () => {
    return (
        <div className="
            relative
            w-[100px] h-[50px]
            bg-surface-primary hover:bg-surface-tertiary
            rounded-[4px]
            flex-shrink-0
            cursor-pointer
            transition-colors duration-200
        ">
            <img
                src="/src/assets/icons/headerIcons/scarryMonster.png"
                alt="Monster"
                className="
                    absolute left-0 top-0
                    w-[50px] h-[50px]
                    flex-shrink-0
                "
            />
            <div className="
                absolute left-[64px] top-[14px]
                flex justify-center items-center
                w-[22px] h-[22px]
                flex-shrink-0
            ">
                <FullMenuIcon className="
                    w-[22px] h-[22px]
                    [&_path]:fill-white
                " />
            </div>
        </div>
    );
};

//@TODO add animation to monster icon on hover//
