export const CategoryDropdown = () => {
  return (
    <div className="flex items-center gap-2 h-full">
      <span className="font-primary font-semibold flex-shrink-0 text-[14px] leading-5 text-[#8B8B8B] md:text-sm lg:text-base">
        All Categories
      </span>
      <div className="h-6 w-6 rounded-[4px] bg-[#2A2A2A] flex items-center justify-center">
        <svg
          className="h-4 w-4 text-white"
          viewBox="0 0 16 17"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8.00001 9.43856L11.3 6.13856L12.2427 7.08123L8.00001 11.3239L3.75734 7.08123L4.70001 6.13856L8.00001 9.43856Z"
            fill="white"
          />
        </svg>
      </div>
    </div>
  )
}
