import React, { useState, useRef, useEffect } from "react";

const XDRSimulator = () => {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 - 100)
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (e.touches.length === 0) return;
    handleMove(e.touches[0].clientX);
  };

  // Add global event listeners for mouseup to ensure drag stops when releasing outside the slider
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      isDragging.current = false;
    };
    window.addEventListener("mouseup", handleGlobalMouseUp);
    window.addEventListener("touchend", handleGlobalMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleGlobalMouseUp);
      window.removeEventListener("touchend", handleGlobalMouseUp);
    };
  }, []);

  return (
    <section id="xdr-section" className="w-full bg-black py-24 text-white">
      <div className="container mx-auto px-6 max-w-5xl">
        
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <span className="text-xs uppercase tracking-widest text-indigo-400 font-bold">Liquid Retina XDR</span>
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white via-indigo-100 to-gray-400 bg-clip-text text-transparent">
            A tela mais brilhante em um portátil.
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            Arraste o controle deslizante abaixo para simular e comparar o alcance dinâmico de um display convencional (SDR) com o extremo contraste e fidelidade de cor da tecnologia Liquid Retina XDR.
          </p>
        </div>

        {/* Interactive Slider Container */}
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="relative w-full aspect-video rounded-3xl overflow-hidden border border-gray-800 shadow-[0_0_50px_rgba(99,102,241,0.15)] cursor-ew-resize select-none"
        >
          {/* BACKGROUND 1: Liquid Retina XDR (Brilliant, colorful, glowing) */}
          <div className="absolute inset-0 w-full h-full bg-[#050505] flex items-center justify-center">
            {/* Simulation of beautiful deep galaxy colors with high contrast */}
            <div className="w-full h-full flex flex-col justify-center items-center relative overflow-hidden">
              {/* Colorful gradient glowing spheres simulating HDR */}
              <div className="absolute top-[20%] left-[25%] w-[40%] h-[40%] bg-radial-gradient from-violet-600 via-indigo-800/40 to-transparent rounded-full filter blur-[50px] opacity-90 animate-pulse" />
              <div className="absolute bottom-[20%] right-[25%] w-[40%] h-[40%] bg-radial-gradient from-cyan-400 via-blue-800/40 to-transparent rounded-full filter blur-[50px] opacity-90" />
              
              {/* Content Text in HDR */}
              <div className="z-10 text-center space-y-3 px-8">
                <h3 className="text-4xl md:text-7xl font-black tracking-tight text-white glow-text-blue">
                  1.600 NITS
                </h3>
                <p className="text-base md:text-xl font-bold text-cyan-300 tracking-wider uppercase">
                  Contraste de 1.000.000:1
                </p>
              </div>

              {/* Tag indicator */}
              <div className="absolute bottom-6 right-8 bg-blue-600/90 backdrop-blur-md text-xs font-bold px-3 py-1.5 rounded-full border border-blue-400/30">
                Liquid Retina XDR
              </div>
            </div>
          </div>

          {/* BACKGROUND 2: Standard SDR Display (Dull, low contrast, washed out) */}
          {/* This layer is clipped horizontally based on sliderPosition */}
          <div 
            style={{ width: `${sliderPosition}%` }}
            className="absolute inset-0 h-full border-r-2 border-white/80 z-10 overflow-hidden bg-[#18181a] flex items-center justify-center transition-all duration-75"
          >
            {/* This inner div needs to have a fixed width equal to the container to prevent stretching */}
            <div className="absolute inset-0 w-[100vw] lg:w-[1024px] h-full flex flex-col justify-center items-center filter saturate-[0.6] brightness-[0.75]">
              {/* Dull colors */}
              <div className="absolute top-[20%] left-[25%] w-[40%] h-[40%] bg-radial-gradient from-purple-800/40 via-transparent to-transparent rounded-full filter blur-[60px] opacity-50" />
              <div className="absolute bottom-[20%] right-[25%] w-[40%] h-[40%] bg-radial-gradient from-blue-900/30 via-transparent to-transparent rounded-full filter blur-[60px] opacity-50" />

              {/* Content Text in SDR */}
              <div className="z-10 text-center space-y-3 px-8 opacity-60">
                <h3 className="text-4xl md:text-7xl font-black tracking-tight text-gray-400">
                  400 NITS
                </h3>
                <p className="text-base md:text-xl font-bold text-gray-500 tracking-wider uppercase">
                  Contraste de 1.000:1
                </p>
              </div>

              {/* Tag indicator */}
              <div className="absolute bottom-6 left-8 bg-gray-900/80 backdrop-blur-md text-xs font-bold px-3 py-1.5 rounded-full border border-white/10">
                Display SDR Padrão
              </div>
            </div>
          </div>

          {/* Slider Handle (Visual control line and knob) */}
          <div 
            style={{ left: `${sliderPosition}%` }}
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
            className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 transition-all duration-75"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-[0_0_15px_rgba(0,0,0,0.5)] border-2 border-indigo-600 flex items-center justify-center transition-transform hover:scale-110">
              <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
              </svg>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-8 flex justify-between text-xs md:text-sm text-gray-500 font-medium px-2">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-gray-700" />
            Tela Convencional (Lado Esquerdo)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
            Liquid Retina XDR (Lado Direito)
          </span>
        </div>

      </div>
    </section>
  );
};

export default XDRSimulator;
