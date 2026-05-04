import Image from "next/image";
import esquites from "@/public/piz.png";
import tacos from "@/public/piz.png";
import quesadilla from "@/public/piz.png";
import CardInfo from "./CardInfo";

export default function TrendingPizzas() {
  return (
    <section className="bg-[#FFF] py-20 text-center">

      {/* Heading */}
      <h2 className=" font-bold text-4xl md:text-5xl text-red-600 tracking-wide">
        WHAT EVERYONE’S LOVING!      </h2>
      <p className="mt-2 text-lg font-semibold tracking-widest text-black">
        TMG BEST SELLERS
      </p>

      {/* Items */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 px-6 max-w-6xl mx-auto">

        {/* Item 1 */}
        {/* <div className="flex flex-col items-center">
          <Image src={esquites} alt="Esquites" className="w-[200px] object-contain" />
          <h3 className="mt-6 text-black text-2xl font-bold tracking-wide">ESQUITES</h3>
          <p className="mt-2 text-black text-sm max-w-xs">
            Corn off the cob topped with sour cream, Tajin and cotija cheese.
          </p>
        </div> */}
        <CardInfo  imagesrc={tacos} title={"BIRRIA TRIO TACOS"} desc={"Three tortillas with cheesy beef birria, onions and cilantro. Served with broth"} />


        {/* Item 2 */}

        <CardInfo  imagesrc={tacos} title={"BIRRIA TRIO TACOS"} desc={"Three tortillas with cheesy beef birria, onions and cilantro. Served with broth"} />

        {/* Item 3 */}
        <CardInfo  imagesrc={tacos} title={"BIRRIA TRIO TACOS"} desc={"Three tortillas with cheesy beef birria, onions and cilantro. Served with broth"} />

        {/* <div className="flex flex-col items-center">
         
          <Image src={quesadilla} alt="Quesadilla" className="w-[200px] object-contain" />
          <h3 className="mt-6 text-black text-2xl font-bold tracking-wide">QUESADILLA STEAK</h3>
          <p className="mt-2 text-black text-sm max-w-xs">
            Flour tortilla filled with cheese and steak. Served with sour cream.
          </p>
        </div> */}

      </div>

      {/* CTA Button */}
      <div className="mt-12">
        <a
          href="/order"
          className="  border-2 border-black bg-red-600 text-white px-8 py-3 rounded-full font-bold tracking-widest hover:bg-red-700 transition"
        >
          START YOUR ORDER
        </a>
      </div>

    </section>
  );
}