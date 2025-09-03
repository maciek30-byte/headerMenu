export const DebugComponent = () => {
  return (
    <div
      className="@container absolute bottom-1/2"
      style={{ width: "100%" }}
    >
      <div
        className="
          w-full h-[100px]
          flex items-center justify-center
          text-lg font-bold text-white
          relative
          bg-gray-700                // Default ('base'/'xs')
          sm:bg-red-500              // Small ('sm')
          md:bg-blue-500             // Medium ('md')
          lg:bg-purple-700           // Large ('lg')
          xl:bg-yellow-500           // Extra Large ('xl')
          2xl:bg-pink-500            // 2XL ('2xl')
          3xl:bg-orange-500          // 3XL ('3xl')
          4xl:bg-green-500           // 4XL ('4xl')
        "
      >
        {/* Default / base */}
        <span className="block sm:hidden">base</span>
        {/* Small */}
        <span className="hidden sm:block md:hidden">sm</span>
        {/* Medium */}
        <span className="hidden md:block lg:hidden">md</span>
        {/* Large */}
        <span className="hidden lg:block xl:hidden">lg</span>
        {/* XL */}
        <span className="hidden xl:block 2xl:hidden">xl</span>
        {/* 2XL */}
        <span className="hidden 2xl:block 3xl:hidden">2xl</span>
        {/* 3XL */}
        <span className="hidden 3xl:block 4xl:hidden">3xl</span>
        {/* 4XL */}
        <span className="hidden 4xl:block">4xl</span>
      </div>
    </div>
  );
}
