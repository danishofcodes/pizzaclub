"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function PizzMore() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // TEXT STAGGER (clean & simple)
      gsap.fromTo(
        textGroupRef.current?.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // IMAGE SLIDE
      gsap.fromTo(
        imageRef.current,
        { x: 120, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
   <section
  ref={sectionRef}
  className="w-full flex items-center justify-center bg-[#efa634] text-white px-6 md:px-16 
             min-h-[420px] md:min-h-[500px] lg:min-h-[520px] py-12"
>
      <div className="grid md:grid-cols-2 gap-10 items-center max-w-7xl w-full">
        
        {/* TEXT */}
        <div ref={textGroupRef} className="space-y-6">
          <p className="text-red-600 text-5xl font-semibold tracking-wide">
            BIG EVENT?
          </p>

          <h2 className="text-black text-4xl md:text-6xl font-extrabold leading-tight">
            WE’VE GOT YOU, GUEY.
          </h2>

          <p className="text-black text-3xl ">
            Taco catering in Orlando for events & parties. Straight from a kitchen that knows how to party.
          </p>

          <button className=" border-2 border-black bg-orange-500 hover:bg-orange-600 transition px-8 py-3 rounded-full font-semibold ">
            Let’s Party
          </button>
        </div>

        {/* IMAGE */}
        <div
          ref={imageRef}
          className="relative w-full h-[350px] md:h-[500px]"
        >
          <Image
            src="/imgfood.webp"
            alt="Tacos"
            fill
            className="object-cover rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}