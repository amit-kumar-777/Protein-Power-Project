import { CiStopwatch } from "react-icons/ci";
import ProteinPackets from "./assets/protein packets.webp";
import CollagenDeficiencyImage from "./assets/collagen deficiency image.jpg";
import ProteinOnSkin from "./assets/protein on skin.webp";
import illustrationVegan from "./assets/background-illustration-vegan-protein-seamless.jpg";
import skin from "./assets/skin.webp";
import Card from "./components/Card";
import GreenCard from "./components/GreenCard";
import SmallCard from "./components/SmallCard";
import BigGreenCard from "./components/BigGreenCard";

function App() {
  return (
    <>
      <header className="flex flex-col sm:flex-row justify-between px-6 gap-2 sm:px-24 py-4 w-full h-auto bg-[#c5dd9d] text-white shadow-md">
        <h1 className="flex justify-center text-2xl font-bold">
          Wellness
          <span className="font-extralight">Reviews</span>
        </h1>
        <div className="flex sm:text-sm justify-center  sm:px-10 sm:py-1 sm:border text-gray-500 border-white sm:rounded  bg-[#f4f8f8] cursor-pointer hover:bg-gray-200 hover:text-white">
          Advertiser Disclosure
        </div>
      </header>

      <main>
        {/* watch */}
        <h3 className="flex justify-center gap-2 mt-8 mb-4 text-gray-700">
          <CiStopwatch className="m-1" /> <span> 4 Minutes to read</span>
        </h3>

        {/* title,image,details */}
        <div className="flex h-auto w-full flex-col items-center  px-6 py-8">
          <h1 className="text-[#00482d] text-5xl font-extrabold text-center max-w-3xl">
            The big
            <span className="text-[#46c9ad]"> collagen powder test</span> : 7
            brands compared
          </h1>
          <p className="text-[#00482d] text-[20px] text-center mt-4 max-w-[850px]">
            Which collagen powder delivers what it promises? We've taken a close
            look at Germany's best-known brands.
          </p>
          <img src={ProteinPackets} alt="Centered" className="h-screen" />
          <h3 className="mt-6 text-[#00482d] text-1xl font-extrabold max-w-5xl italic">
            We tested various collagen powder brands for their beauty
            effectiveness. Which ones deliver on their promises? We examined
            important factors such as solubility, ingredients, and value for
            money.
          </h3>
          <p className="mt-2 text-[#00482d] max-w-5xl font-medium">
            <span className="font-bold">There's no question: </span> collagen
            powders are trending. Countless testimonials, beauty experts, and
            scientific studies praise collagen powder as the most effective
            anti-aging solution. For firm, radiant skin, shiny hair, and
            flexible joints, it's important to maintain stable collagen
            production in the body. Collagens are the building blocks that give
            these tissues their structure. But does that mean that every
            collagen powder actually works? Unfortunately, it's not quite that
            simple. That's why we've taken the time to take a close look at the
            most popular collagen powders.
          </p>
          <button className="mt-4 border py-2 px-8 rounded font-medium bg-[#46c9ad] text-white hover:bg-white hover:border-[#46c9ad] hover:text-[#46c9ad]">
            Direct to the text winner
          </button>
        </div>

        <Card />

        {/*  3rd Section */}
        <div className="flex flex-col items-center px-6 py-10">
          {/* Title */}
          <h1 className=" text-[#0f1a16] text-4xl font-bold text-center mb-8 max-w-4xl">
            Here’s what you should look for in your collagen product:
          </h1>
          {/* Grid Section */}
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl items-center">
            <ul className="list-disc text-[#00482d] text-base font-medium space-y-4 pl-5">
              <ul>
                ✅ <span className="font-bold"> Purity and quality</span> Purity
                and quality: Choose only collagen from grass-fed, pasture-raised
                cattle or sustainably sourced seafood.
              </ul>
              <ul>
                ✅{" "}
                <span className="font-bold">
                  {" "}
                  Hydrolyzed collagen peptides:
                </span>{" "}
                Hydrolyzed collagen peptides mean that the amino acids have been
                broken down for easy digestion and absorption.
              </ul>
              <ul>
                ✅{" "}
                <span className="font-bold">
                  {" "}
                  A combination of collagens (types I & III):
                </span>{" "}
                This combination is optimal for health because these collagen
                types make up 90% of the total collagen in your body
              </ul>
              <ul>
                ✅<span className="font-bold"> Effectiveness:</span> Make sure
                you get at least 8g of pure collagen per serving, no additives
                or flavors!
              </ul>
              <ul>
                ✅ <span className="font-bold">Taste & Mixability:</span> Most
                commercially available collagen supplements taste bad and don't
                mix well. Try to find a flavorless collagen supplement that you
                enjoy taking every morning!
              </ul>
            </ul>
            <img
              src={skin}
              alt="Skin Image"
              className="w-full max-w-sm mx-auto rounded-lg shadow-md"
            />
          </div>
        </div>

        {/*  4th Section */}
        <div className="flex flex-col items-center px-6 py-10">
          {/* Title */}
          <h1 className="text-[#00482d] font-bold text-4xl sm:text-4xl max-w-2xl text-center">
            How to tell if you have a collagen deficiency
          </h1>
          <div className="grid md:grid-cols-2 mt-10 items-center max-w-6xl">
            <img
              src={CollagenDeficiencyImage}
              alt="CollagenDeficiencyImage"
              className="w-full max-w-md mx-auto rounded shadow-md"
            />
            <div className="px-2">
              <p className="text-[#00482d] font-medium mb-6">
                Before taking collagen powder, it's good to know how you can
                benefit from it{" "}
                <span className="font-bold">
                  Generally, collagen production declines significantly in your
                  mid-20s, and clear signs can include:
                </span>
              </p>
              {/* Bellow Points */}
              <ul className="list-none text-[#00482d] text-base font-bold space-y-3">
                {[
                  "Facial wrinkles or impure skin",
                  "Joint pain",
                  "Digestive problems",
                  "Thin or flat-looking hair",
                  "Slowed wound healing",
                  "Slow recovery after exercise",
                ].map((item, idx) => (
                  <li className="flex items-start gap-2" key={idx}>
                    <span className="text-red-600">❌</span>
                    <span className="">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="max-w-4xl items-center my-8 text-[#00482d] font-medium">
            The sad biological reality:{" "}
            <span className="font-bold">
              The older you get, the less collagen your body produces
            </span>
            . Production begins to decline in your mid-20s. By 40, it's already
            down to 25%, and by 60, it's down to more than 50%. <br />
            As the body produces less collagen each day, skin becomes looser,
            hair thins, joints, bones and muscles lose strength, and the
            digestive system functions less effectively.
          </p>
        </div>

        {/* Green Card */}
        <GreenCard />
        <SmallCard />

        {/* 5th Section */}
        <div className="flex flex-col items-center px-6 py-10">
          {/* Title */}
          <h1 className=" text-[#00482d] text-4xl font-bold text-center mb-8 max-w-4xl">
            The main benefits of Protein:
          </h1>
          {/* Grid Section */}
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl items-center">
            <ul className="list-disc text-[#00482d] text-base font-medium space-y-4 pl-5">
              <ul>
                ✅{" "}
                <span className="font-bold"> High-Quality Protein Source </span>{" "}
                Choose protein from complete sources like whey, casein, or plant
                blends with all essential amino acids.
              </ul>
              <ul>
                ✅{" "}
                <span className="font-bold">
                  {" "}
                  Minimal Added Sugars and Fillers:
                </span>{" "}
                Avoid products with high sugar content, artificial sweeteners,
                or unnecessary additives.
              </ul>
              <ul>
                ✅{" "}
                <span className="font-bold">
                  {" "}
                  Adequate Protein Per Serving:
                </span>{" "}
                Look for at least 20–25g of protein per serving to effectively
                support muscle repair and growth.
              </ul>
              <ul>
                ✅
                <span className="font-bold">
                  {" "}
                  Digestibility and Absorption :
                </span>{" "}
                Go for proteins that are easy on the stomach and have added
                enzymes or probiotics for better digestion.
              </ul>
              <ul>
                ✅{" "}
                <span className="font-bold">
                  Transparent Labeling and Testing :
                </span>{" "}
                Ensure the brand provides third-party testing and clearly lists
                all ingredients and nutritional info.
              </ul>
            </ul>
            <img
              src={ProteinOnSkin}
              alt="ProteinOnSkin"
              className="w-full max-w-sm mx-auto rounded-lg shadow-md"
            />
          </div>
        </div>
        <BigGreenCard />

        {/* 6th Section */}
        <div className="relative h-[80vh] w-full text-[#00482d]">
          {/* BackGround Image */}
          <img
            src={illustrationVegan}
            alt="illustrationVegan"
            className="w-full h-[80vh] object-cover"
          />
          {/* Overlay Text */}
          <div className="absolute top-14 left-0 w-full h-[calc(80vh-3.5rem)] overflow-y-auto px-4 md:px-[70px]">
            <div className="max-w-5xl mx-auto p-2 bg-white/80 ">
              <h1 className="pl-24 text-2xl md:text-3xl font-extrabold text-center tracking-wider max-w-4xl mx-auto">
                What distinguishes the test winner - Primal Harvest Collagen
              </h1>
              <p className="mt-4 md:mt-6 text-sm md:text-base max-w-7xl md:w-full font-medium md:pr-12">
                Primal Harvest Collagen comes from grass-fed, pasture-raised
                cattle . It is tasteless and provides a full spectrum of
                collagen to support hair, skin, nails, joints, bones, and gut
                health. It contains the premium collagen Solugel Ultra BD .
                <br /> <br /> We have no doubt about the quality and
                effectiveness of our collagen powder. Backed by scientific
                research, premium ingredients, and a strong money-back
                guarantee, we're confident that our number one choice is the
                only collagen supplement you'll ever need.
                <br /> <br /> The price becomes cheaper if you buy multiple
                doses. Since continued use for months is recommended for best
                results, purchasing a 3-6 month supply is a good idea.
                <br /> <br />
                There's just one small thing: the cans are selling out very
                quickly. So we recommend you hurry and place your order.
                <br /> <br />
                In summary, Primal Harvest stands out with its unique
                combination of natural ingredients and a powerful formula backed
                by scientific research. You can not only taste the high quality,
                you can also feel it. We recommend taking the collagen powder
                for at least four weeks to see results.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer>
        <div className="text-[#00482d] flex flex-col items-center p-6 mt-2 bg-[#ecf1f1]">
          <h3 className="text-2xl md:text-3xl font-bold">References</h3>
          <div className="w-full md:px-20 md:py-4 md:space-y-2">
            <ul className="space-y-2 list-decimal pl-4 text-sm">
              <li>
                David M. Reilly, Jennifer Lozano: Skin collagen through the
                lifestages: importance for skin health and beauty
              </li>
              <li>
                Mishti Khatri, Robert J. Naughton, Tom Clifford, Liam D. Harper,
                and Liam Corr: The effects of collagen peptide supplementation
                on body composition, collagen synthesis, and recovery from joint
                injury and exercise: a systematic review
              </li>
              <li>
                Liane Bolke, Gerrit Schlippe, Joachim Gerß and Werner Voss: A
                Collagen Supplement Improves Skin Hydration, Elasticity,
                Roughness, and Density: Results of a Randomized,
                Placebo-Controlled, Blind Study
              </li>
            </ul>
          </div>
          <span className="items-center text-sm text-black">
            Copyright © www.wellnessreviews.de 2025 <br />
            <span className="text-xs">
              www.wellnessreviews.de is 100% safe and secure
            </span>
          </span>
          <div className="text-center md:w-full text-[#00482d] mt-4 ">
            <p className="border-t ml-20 md:max-w-6xl pt-6 text-sm">
              Food supplements should not be used as a substitute for a balanced
              and varied diet and a healthy lifestyle. If you are taking
              medication or under medical supervision, or if you are pregnant or
              breastfeeding, please consult a physician before taking a food
              supplement. The information on this website or this company is in
              no way a substitute for personal treatment by your physician and
              should not be considered medical advice. The references on this
              website are individual cases and do not guarantee that your
              experience will be the same. All content, including text,
              graphics, photos, and information on or available from this
              website are intended for general information purposes only.
            </p>
            <p className="ml-20 md:max-w-6xl pt-6 text-sm">
              Registered trademarks used on this website are the property of
              their respective owners, and no endorsement is implied or
              expressed by our website. Ratings may be influenced by the
              comparison between health products and our top picks.{" "}
            </p>
          </div>
        </div>
        <div className="text-sm flex justify-center gap-4 px-4 md:justify-around md:px-40 text-[#00482d] underline flex-wrap">
          <a href="">Privacy Policy</a>
          <a href="">Teams & Condition</a>
          <a href="">Member Orianizations </a>
          <a href="">Contact</a>
          <a href="">Logout</a>
          <a href="">imprint</a>
        </div>
      </footer>
    </>
  );
}

export default App;
