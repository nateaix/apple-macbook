import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

const Hero = () => {
  const container = useRef(null);
  const videoRef = useRef(null);
  const textRef = useRef(null);
  const priceRef = useRef(null);

  useGSAP(
    () => {
       videoRef.current.play(); 
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(videoRef.current, {
        x: "-50%",
        duration: 1.2,
      });

      tl.from(textRef.current.children, {
        x:80,
        duration: 0.6,
      },"<");

        tl.from(
          priceRef.current.children,
          {
            y: 30,
            ease:"power1.inOut",
            stagger: 0.15,
            duration: 0.6,
          },
          "<"
        );
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      className="w-full min-h-screen relative text-white flex flex-col lg:flex-row items-center overflow-x-hidden"
    >
      {/* Video Section */}
      <div className="w-full lg:w-[70%] aspect-video overflow-hidden">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          src="/Videos/macbook2.mp4"
          muted
          playsInline
          preload="metadata"
          poster="/Images/macbook-poster.webp"
        />
      </div>

      {/* Text Section */}
      <div className="w-full lg:absolute lg:w-[40%] lg:right-10 text-center lg:text-right px-6">
        <div ref={textRef} className="mt-10">
          <h1 className="translate-y-10 text-[6vw] lg:text-[4vw] lg:leading-[5vw] font-bold bg-linear-to-r from-white to-blue-400 bg-clip-text text-transparent">
            MacBook Pro 14″. Agora com a potência do chip M4.
          </h1>
        </div>

        <div ref={priceRef} className="space-y-3">
          <div className="text-[4.2vw] mt-5 lg:text-[1.5vw] font-bold">
            <p className="translate-y-7.5">
              A partir de $1,599.00 ou $133.25/mês.
            </p>
            <p className="translate-y-7.5">em até 12x sem juros.</p>
          </div>

          <div className="flex mt-5 pb-10 lg:text-[1.3vw] items-center lg:justify-end justify-center gap-5">
            <button 
              onClick={() => {
                const el = document.getElementById("customizer-section");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="translate-y-7.5 bg-blue-600 hover:bg-blue-700 hover:scale-105 transition duration-150 px-6 py-2 rounded-full cursor-pointer font-semibold"
            >
              Comprar
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById("ports-section");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="translate-y-7.5 bg-gray-800 hover:bg-gray-700 hover:scale-105 transition duration-150 px-6 py-2 rounded-full cursor-pointer font-semibold border border-gray-700"
            >
              Saiba Mais
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
