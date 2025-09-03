export const LogoComponent = ({label}: {label: string}) => {
    return (
        <div className="
            inline-flex items-center
        ">
          <span className="
              font-logo font-extrabold
              text-[40px] leading-[48px]
              text-accent uppercase
              tracking-normal
          ">
            {label}
          </span>
        </div>
    );
};