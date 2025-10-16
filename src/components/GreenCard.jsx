import React from "react";

function GreenCard() {
  return (
    <div className="relative flex justify-center text-center items-end text-white h-[50vh] px-4">
      {/* Centered title */}
      <h2 className="absolute top-4 left-1/2 transform -translate-x-1/2 md:text-2xl text-xl font-bold text-white z-10">
        FACTS & FIGURES
      </h2>
      <div className="flex flex-row bg-[#1d7d67] w-full max-w-5xl border border-white shadow-2xl rounded px-8 py-6 h-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end justify-center w-full">
          <div className="h-36 bg-[#279b81] px-12 py-8 border-3 rounded-tl-3xl rounded-br-3xl shadow-2xl font-bold">
            of the total protein contained in the body is collagen (1)
          </div>
          <div className="h-36 bg-[#279b81] px-12 py-8 border-3 rounded-tl-3xl rounded-br-3xl shadow-2xl font-bold">
            The body loses collagen with each year of life from the mid-20s (2)
          </div>
          <div className="h-36 bg-[#279b81] px-12 py-8 border-3 rounded-tl-3xl rounded-br-3xl shadow-2xl font-bold">
            hydrolyzed collagen per day has been shown to improve skin moisture
            and collagen density (3)
          </div>
        </div>
      </div>
    </div>
  );
}

export default GreenCard;
