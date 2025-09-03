const SmallScreenOverlay = () => {
  return (
    <div className="
        fixed inset-0
        flex items-center justify-center
        z-[100]
        bg-black/80
        max-[360px]:flex hidden
    ">
      <div className="
          text-center
          bg-white
          rounded-lg
          p-6 mx-4
      ">
        <h2 className="
            font-bold
            text-lg
            mb-2
        ">Screen Too Small</h2>
        <p className="
            text-sm
            text-gray-600
        ">
          Please use a device with a larger screen or rotate your device.
        </p>
      </div>
    </div>
  );
};

export default SmallScreenOverlay;