import { Url } from "next/dist/shared/lib/router/router";
import Image from "next/image";

type CardInfoProps = {
  imagesrc: Url;
  title: string;
  desc: string;
};

export default function CardInfo({ imagesrc, title, desc }: CardInfoProps) {
  return (
    // <div className="flex flex-col items-center">
    //   <div className="text-black text-sm">Ordered by 102 people</div>
    //   <Image
    //     src={imagesrc}
    //     alt={title}
    //     width={220}
    //     height={220}
    //     className="object-contain"
    //   />
    //   <h3 className="mt-6 text-black text-2xl font-bold tracking-wide">
    //     {title}
    //   </h3>
    //   <p className="mt-2 text-black text-sm max-w-xs">{desc}</p>
    // </div>
    <div className="rounded-lg flex flex-col items-center transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl cursor-pointer">

<div className="relative p-4">
    
    {/* 🔥 Solid colorful tag */}
    <div className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-semibold px-3 py-3 rounded-[50px] w-[70px] h-[70px] text-center leading-tight shadow-lg">
      Ordered by 102 people
    </div>

    <Image
      src={imagesrc}
      alt={title}
      width={220}
      height={220}
      className="object-contain"
    />
  </div>

  <h3 className="mt-6 text-black text-2xl font-bold tracking-wide">
    {title}
  </h3>

  <p className=" p-4 mt-2 text-black text-sm max-w-xs">{desc}</p>
</div>
  );
}