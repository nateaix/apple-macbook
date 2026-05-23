import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef, useState } from "react";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(ScrollTrigger);

const Showcase = () => {
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });
  const [activeChipPart, setActiveChipPart] = useState("cpu");
  const chartRef = useRef(null);

  const chipParts = {
    cpu: {
      title: "CPU de 10 núcleos",
      stats: "Até 1.8x mais rápido que o M1",
      desc: "Composto por 4 núcleos de desempenho e 6 de eficiência. Lida com projetos de compilação complexos no Xcode e mixagem de áudio profissional com extrema facilidade de consumo de bateria.",
      perf: 85
    },
    gpu: {
      title: "GPU de 30 núcleos (M4 Max)",
      stats: "Até 4.0x mais rápido em renderização que o M1",
      desc: "Traz trazamento de raios acelerado por hardware (Ray Tracing) e Mesh Shading para Mac pela primeira vez nesta categoria. Os jogos rodam com taxa de quadros superestável e reflexos realistas.",
      perf: 100
    },
    neural: {
      title: "Neural Engine de 16 núcleos",
      stats: "38 Trilhões de operações por segundo",
      desc: "Projetado especialmente para acelerar tarefas de Inteligência Artificial e Machine Learning locais. Executa transcrições de voz, análise de imagem e geração de código em microssegundos de forma segura.",
      perf: 95
    },
    memory: {
      title: "Largura de banda de até 120 GB/s",
      stats: "Memória unificada integrada ao encapsulamento",
      desc: "Permite que a CPU e a GPU acessem os mesmos dados sem a necessidade de copiá-los de um barramento externo, acelerando exponencialmente tarefas de IA e processamento gráfico massivo.",
      perf: 90
    }
  };

  useGSAP(() => {
    // 1. Zoom Mask Scroll Animation
    if (!isTablet) {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: "#showcase",
          start: "top top",
          end: "bottom top",
          scrub: true,
          pin: true,
        }
      });
      timeline.to(".mask img", {
        transform: "scale(1.1)"
      }).to(".content", { opacity: 1, y: 0, ease: "power1.in" });
    }

    // 2. Bar Chart Scroll Animation
    if (chartRef.current) {
      gsap.from(".chart-bar", {
        scaleX: 0,
        duration: 1.5,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: chartRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });
    }
  }, [isTablet]);

  return (
    <section id="showcase" className="bg-black">
      {/* Scroll Trigger Zoom Mask Section */}
      <div className="media">
        <video src="/Videos/game.mp4" loop muted playsInline autoPlay></video>
        <div className="mask lg:-mt-[2vw]">
          <img src="/Images/mask-logo.svg" alt="" />
        </div>
      </div>

      {/* Intro Text Section */}
      <div className="content">
        <div className="wrapper">
          <div className="lg:max-w-md">
            <span className="text-xs uppercase tracking-widest text-indigo-400 font-bold">Motor Gráfico Revolucionário</span>
            <h2 className="mt-2">Rocket Chip</h2>
            <div className="space-y-5 mt-7 pe-10 font-normal text-sm md:text-base text-gray-400">
              <p>
                Apresentando o {""}
                <span className="text-white font-bold">
                  M4, a próxima geração de silício da Apple
                </span>
                . Desenvolvido com tecnologia de 3 nanômetros de segunda geração, ele entrega desempenho incomparável.
              </p>
              <p>Ele impulsiona a Apple Intelligence no MacBook Pro, executando modelos locais de linguagem de forma incrivelmente rápida.</p>
              <p>
                Um mecanismo de exibição totalmente novo oferece precisão de tirar o fôlego,
                fidelidade de cor e brilho máximo. Uma GPU de última geração com
                traçado de raios (Ray Tracing) acelerado por hardware traz gráficos de nível de console para a ponta dos seus dedos.
              </p>
              <p className="text-blue-500 hover:text-blue-400 cursor-pointer font-semibold transition">
                Saiba mais sobre a Apple Intelligence &rarr;
              </p>
            </div>
          </div>

          <div className="max-w-3xl space-y-14">
            <div className="space-y-2 text-gray-400">
              <p className="text-xs uppercase tracking-widest">Desempenho Gráfico Pro</p>
              <h3 className="text-3xl lg:text-6xl font-extrabold text-white glow-text-blue">Até 4x mais rápido</h3>
              <p className="text-sm font-medium">do que o chip M2 para renderização profissional no OctaneRender.</p>
            </div>
            <div className="space-y-2 text-gray-400">
              <p className="text-xs uppercase tracking-widest">Capacidades de CPU</p>
              <h3 className="text-3xl lg:text-6xl font-extrabold text-white glow-text-purple">Até 1.5x mais rápido</h3>
              <p className="text-sm font-medium">desempenho de processamento CPU do que o chip M2.</p>
            </div>
          </div>
        </div>

        {/* ---------------- INTERACTIVE M4 CHIP BLOCK DIAGRAM ---------------- */}
        <div className="container mx-auto px-6 py-20 max-w-5xl">
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs uppercase tracking-widest text-indigo-400 font-bold">Arquitetura Integrada</span>
            <h2 className="text-3xl md:text-5xl font-bold">Explore o Chip M4 por Dentro.</h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              Clique nos componentes do silício para examinar as estatísticas e saber como cada subsistema funciona de maneira integrada.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual Chip Representation */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-[300px] h-[300px] bg-gradient-to-br from-gray-900 to-black border-4 border-gray-800 rounded-3xl p-6 relative flex flex-col justify-between shadow-[0_0_50px_rgba(99,102,241,0.2)]">
                
                {/* Chip Title Glow */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                  <div className="w-24 h-24 bg-blue-500 rounded-full filter blur-xl animate-pulse" />
                </div>
                
                <div className="text-center font-bold tracking-widest text-lg text-indigo-400 border-b border-gray-800 pb-2">
                  APPLE M4
                </div>

                <div className="grid grid-cols-2 gap-3 h-[180px] mt-4">
                  {/* CPU Button */}
                  <button 
                    onClick={() => setActiveChipPart("cpu")}
                    className={`rounded-xl border font-bold flex flex-col justify-center items-center gap-1 transition ${
                      activeChipPart === "cpu" 
                        ? "border-blue-500 bg-blue-500/10 shadow-[0_0_15px_rgba(59,130,246,0.2)] text-white" 
                        : "border-gray-800 hover:border-gray-700 bg-black/40 text-gray-400"
                    }`}
                  >
                    <span className="text-sm">CPU</span>
                    <span className="text-[10px] text-gray-500">10 Cores</span>
                  </button>

                  {/* GPU Button */}
                  <button 
                    onClick={() => setActiveChipPart("gpu")}
                    className={`rounded-xl border font-bold flex flex-col justify-center items-center gap-1 transition ${
                      activeChipPart === "gpu" 
                        ? "border-indigo-500 bg-indigo-500/10 shadow-[0_0_15px_rgba(99,102,241,0.2)] text-white" 
                        : "border-gray-800 hover:border-gray-700 bg-black/40 text-gray-400"
                    }`}
                  >
                    <span className="text-sm">GPU</span>
                    <span className="text-[10px] text-gray-500">30 Cores</span>
                  </button>

                  {/* Neural Engine Button */}
                  <button 
                    onClick={() => setActiveChipPart("neural")}
                    className={`rounded-xl border font-bold flex flex-col justify-center items-center gap-1 transition ${
                      activeChipPart === "neural" 
                        ? "border-purple-500 bg-purple-500/10 shadow-[0_0_15px_rgba(168,85,247,0.2)] text-white" 
                        : "border-gray-800 hover:border-gray-700 bg-black/40 text-gray-400"
                    }`}
                  >
                    <span className="text-sm">NEURAL</span>
                    <span className="text-[10px] text-gray-500">16 Cores</span>
                  </button>

                  {/* Memory Button */}
                  <button 
                    onClick={() => setActiveChipPart("memory")}
                    className={`rounded-xl border font-bold flex flex-col justify-center items-center gap-1 transition ${
                      activeChipPart === "memory" 
                        ? "border-pink-500 bg-pink-500/10 shadow-[0_0_15px_rgba(236,72,153,0.2)] text-white" 
                        : "border-gray-800 hover:border-gray-700 bg-black/40 text-gray-400"
                    }`}
                  >
                    <span className="text-sm">MEMORY</span>
                    <span className="text-[10px] text-gray-500">120 GB/s</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Information Card */}
            <div className="lg:col-span-6">
              <div className="glass-panel rounded-3xl p-8 space-y-4 min-h-[220px] relative overflow-hidden">
                {/* Visual gradient highlight based on active selection */}
                <div className={`absolute top-0 left-0 w-2 h-full ${
                  activeChipPart === "cpu" ? "bg-blue-500" :
                  activeChipPart === "gpu" ? "bg-indigo-500" :
                  activeChipPart === "neural" ? "bg-purple-500" : "bg-pink-500"
                }`} />

                <span className="text-xs uppercase tracking-widest font-extrabold text-indigo-400">
                  {chipParts[activeChipPart].title}
                </span>
                
                <h3 className="text-2xl font-bold text-white tracking-tight mt-1">
                  {chipParts[activeChipPart].stats}
                </h3>
                
                <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                  {chipParts[activeChipPart].desc}
                </p>

                {/* Progress bar simulation of relative performance */}
                <div className="space-y-1.5 pt-4">
                  <div className="flex justify-between text-xs font-semibold text-gray-400">
                    <span>Performance Operacional Relativa</span>
                    <span className="text-white font-bold">{chipParts[activeChipPart].perf}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden">
                    <div 
                      style={{ width: `${chipParts[activeChipPart].perf}%` }}
                      className={`h-full rounded-full transition-all duration-500 ${
                        activeChipPart === "cpu" ? "bg-blue-500" :
                        activeChipPart === "gpu" ? "bg-indigo-500" :
                        activeChipPart === "neural" ? "bg-purple-500" : "bg-pink-500"
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ---------------- PERFORMANCE CHARTS (GSAP ANIMATED) ---------------- */}
        <div ref={chartRef} className="container mx-auto px-6 py-20 max-w-4xl border-t border-gray-900">
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs uppercase tracking-widest text-indigo-400 font-bold">Gráfico de Desempenho</span>
            <h2 className="text-3xl md:text-5xl font-bold">A Evolução de Performance.</h2>
            <p className="text-gray-400 text-sm">
              Comparativo de velocidade de renderização gráfica em aplicações pro (OctaneRender).
            </p>
          </div>

          <div className="space-y-6">
            {/* M4 */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-semibold">
                <span className="text-white font-bold flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  M4 (MacBook Pro Novo)
                </span>
                <span className="text-blue-400 font-bold">4.0x (Mais rápido)</span>
              </div>
              <div className="w-full h-4 bg-gray-900 rounded-full overflow-hidden">
                <div className="chart-bar h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 origin-left" style={{ width: "100%" }} />
              </div>
            </div>

            {/* M3 */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-semibold">
                <span className="text-gray-300 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500/60" />
                  M3
                </span>
                <span className="text-gray-400">2.5x</span>
              </div>
              <div className="w-full h-4 bg-gray-900 rounded-full overflow-hidden">
                <div className="chart-bar h-full rounded-full bg-indigo-500/60 origin-left" style={{ width: "62.5%" }} />
              </div>
            </div>

            {/* M2 */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-semibold">
                <span className="text-gray-300 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-700" />
                  M2
                </span>
                <span className="text-gray-400">1.4x</span>
              </div>
              <div className="w-full h-4 bg-gray-900 rounded-full overflow-hidden">
                <div className="chart-bar h-full rounded-full bg-gray-700 origin-left" style={{ width: "35%" }} />
              </div>
            </div>

            {/* M1 */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-semibold">
                <span className="text-gray-300 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-800" />
                  M1 (Base de Referência)
                </span>
                <span className="text-gray-400">1.0x</span>
              </div>
              <div className="w-full h-4 bg-gray-900 rounded-full overflow-hidden">
                <div className="chart-bar h-full rounded-full bg-gray-800 origin-left" style={{ width: "25%" }} />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Showcase;
