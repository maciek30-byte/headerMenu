interface NotificationBadgeProps {
  count: number;
}

export const NotificationBadge = ({ count }: NotificationBadgeProps) => {
  if (count === 0) {
    return null;
  }

  return (
    <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#CBFE34] rounded-full flex items-center justify-center">
      <span className="text-black font-bold text-[10px] leading-[11px] font-['Montserrat']">
        {count}
      </span>
    </div>
  );
};
