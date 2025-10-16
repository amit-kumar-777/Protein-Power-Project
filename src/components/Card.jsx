import React from "react";

function Card() {
  return (
    <div className="flex justify-center items-center bg-gray-50 ">
      <div className="border border-white shadow-2xl w-full max-w-5xl rounded bg-white px-10 py-10 pb-12">
        <h1 className="text-2xl text-[#072c1e] font-bold">
          Not all collagen powders are the same. What's the key?
        </h1>
        <p className="text-[#00482d] mt-2 font-medium text-justify tracking-wide">
          Anyone looking for collagen powders should first know that there are
          28 types of collagen. However, the most important collagen types are
          types I, II, and III, as they make up the majority of the collagen in
          our body. In varying combinations, they form the basic structure for
          the connective tissue of skin, hair, nails, bones, tendons, muscles,
          and cartilage. What also determines the quality of a powder is the
          origin of the collagen and the active ingredients that enhance its
          effects.
        </p>
      </div>
    </div>
  );
}

export default Card;
