import React from "react";
import ProteinPowderVariety from "../assets/Variety_Pack_Protein.webp";

function BigGreenCard() {
  return (
    <div className="flex flex-col items-center px-6 py-10 bg-[#279b81] text-white">
      <h2 className="text-3xl font-bold text-center max-w-6xl">
        Our test: Which collagen powders contain active ingredients?
      </h2>
      <div className="grid md:grid-cols-2 mt-8 max-w-5xl font-medium md:gap-4">
        <img
          src={ProteinPowderVariety}
          alt="ProteinPowderVariety"
          className="w-full max-w-md mx-auto rounded-lg shadow-md"
        />
        <p>
          Many protein powders on the market claim to provide specific amounts
          of protein, amino acids (like leucine), or “special” ingredients, but
          not all deliver on those promises. To ensure a powder really contains
          its active ingredients, look for products that have been third‑party
          tested or certified by organizations like NSF, USP, or Informed‑Sport.
          These certifications offer independent verification that what’s on the
          label matches what’s in the tub — 
          <br />
          for example:-
          <br />
          the amount of protein per serving, the amino acid profile, and absence
          of harmful contaminants. Honest labeling should also avoid vague terms
          like “proprietary blend” without showing the exact weights of each
          component, because such blends can hide low amounts of the active
          ingredients. Additionally, reliable brands often publish Certificates
          of Analysis (COAs), which are detailed lab reports showing ingredient
          breakdowns, purity, and safety testing. Without these, there’s a risk
          you’re paying for something weaker—or even adulterated—than
          advertised.
        </p>
      </div>
    </div>
  );
}

export default BigGreenCard;
