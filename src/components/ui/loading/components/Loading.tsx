import useLoaderAnimation from "@/components/ui/loading/animations/useLoaderAnimation";

const Loading = () => {
  const { containerRef, loaderRef } = useLoaderAnimation();

  return (
    <div
      className="fixed inset-0 flex justify-center items-center h-screen w-screen bg-stone-800 z-50 pointer-events-none opacity-0"
      ref={containerRef}
    >
      <div className="w-60 md:w-96 h-10 border-2 border-sky-600 rounded-full overflow-hidden">
        <div
          className="h-full w-0 bg-[url('/loader-background.svg')] text-white text-xl font-semibold flex justify-center items-center"
          ref={loaderRef}
        >
          Loading...
        </div>
      </div>
    </div>
  );
};

export default Loading;
