import React, { useState } from "react";

const PortsShowcase = () => {
  const [activePort, setActivePort] = useState(null);

  const leftPorts = [
    {
      id: "magsafe",
      name: "MagSafe 3",
      x: "15%",
      y: "40%",
      desc: "Porta de recarga rápida e segura. Conecta magneticamente e se solta se alguém tropeçar no cabo, protegendo seu MacBook.",
      specs: "Suporta recarga rápida de até 140W com adaptador de energia compatível."
    },
    {
      id: "tb4_1",
      name: "Thunderbolt 4 (USB-C) #1",
      x: "38%",
      y: "40%",
      desc: "Porta de alta velocidade versátil. Suporta transferência de dados, carregamento e conexão de vídeo.",
      specs: "Velocidades de até 40 Gb/s. Suporta DisplayPort e USB 4."
    },
    {
      id: "tb4_2",
      name: "Thunderbolt 4 (USB-C) #2",
      x: "56%",
      y: "40%",
      desc: "Segunda porta de alta velocidade para encadear dispositivos profissionais de alto desempenho.",
      specs: "Protocolos PCIe de 32 Gb/s integrados para SSDs externos ultrarrápidos."
    },
    {
      id: "audio",
      name: "Entrada de 3.5 mm",
      x: "82%",
      y: "40%",
      desc: "Entrada para fones de ouvido de alta impedância, ideal para audiófilos e produtores musicais.",
      specs: "Ajuste dinâmico integrado para fones de alta e baixa impedância."
    }
  ];

  const rightPorts = [
    {
      id: "sdxc",
      name: "Slot de cartão SDXC",
      x: "20%",
      y: "40%",
      desc: "Perfeito para fotógrafos e videomakers importarem arquivos RAW e vídeos diretamente da câmera.",
      specs: "Suporta o padrão UHS-II com velocidades de leitura/gravação extremas."
    },
    {
      id: "hdmi",
      name: "Porta HDMI",
      x: "50%",
      y: "40%",
      desc: "Conexão direta a TVs, projetores e monitores externos de alta resolução sem adaptadores.",
      specs: "Suporta saída de vídeo multicanal e resoluções de até 8K a 60Hz ou 4K a 240Hz."
    },
    {
      id: "tb4_3",
      name: "Thunderbolt 4 (USB-C) #3",
      x: "78%",
      y: "40%",
      desc: "Porta adicional na lateral direita para dar flexibilidade total de conexões em qualquer lado da mesa.",
      specs: "Especificação idêntica às portas esquerdas, completando 3 conexões Thunderbolt."
    }
  ];

  return (
    <section id="ports-section" className="w-full bg-[#0a0a0b] py-24 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-800 to-transparent" />
      
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Title */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-indigo-400 font-bold">Conectividade Extrema</span>
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Conecte tudo o que você precisa.
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
            Uma linha completa de portas de alta performance para dispensar o uso de adaptadores e hubs externos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual Interactive Chassis */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* LEFT PROFILE */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-gray-400 font-semibold px-2">Lateral Esquerda</h4>
              <div className="relative bg-[#161617] h-20 rounded-2xl border border-gray-800 flex items-center justify-center overflow-hidden">
                {/* Visual Line representing the laptop chassis edge */}
                <div className="absolute w-[90%] h-3 bg-[#262627] rounded-sm flex items-center justify-between px-6">
                  {/* Visual Mock of MagSafe */}
                  <div className="w-6 h-2 bg-[#000] border border-gray-700 rounded-sm" />
                  {/* Visual Mocks of USB-Cs */}
                  <div className="flex gap-4">
                    <div className="w-5 h-1.5 bg-[#000] border border-gray-700 rounded-sm" />
                    <div className="w-5 h-1.5 bg-[#000] border border-gray-700 rounded-sm" />
                  </div>
                  {/* Audio Jack */}
                  <div className="w-3 h-3 rounded-full bg-[#000] border border-gray-700" />
                </div>

                {/* Hotspots */}
                {leftPorts.map((port) => (
                  <button
                    key={port.id}
                    onClick={() => setActivePort(port)}
                    style={{ left: port.x, top: port.y }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-300 ${
                      activePort?.id === port.id 
                        ? "bg-blue-500/30 scale-125 z-20" 
                        : "bg-black/80 hover:bg-blue-500/20"
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 rounded-full ${activePort?.id === port.id ? "bg-blue-400 scale-110" : "bg-blue-500 hotspot-pulse"}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT PROFILE */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-gray-400 font-semibold px-2">Lateral Direita</h4>
              <div className="relative bg-[#161617] h-20 rounded-2xl border border-gray-800 flex items-center justify-center overflow-hidden">
                {/* Visual Line representing the laptop chassis edge */}
                <div className="absolute w-[90%] h-3 bg-[#262627] rounded-sm flex items-center justify-between px-6">
                  {/* SDXC */}
                  <div className="w-7 h-1.5 bg-[#000] border border-gray-700 rounded-sm" />
                  {/* HDMI */}
                  <div className="w-6 h-2.5 bg-[#000] border border-gray-700 rounded-sm" />
                  {/* USB-C */}
                  <div className="w-5 h-1.5 bg-[#000] border border-gray-700 rounded-sm" />
                </div>

                {/* Hotspots */}
                {rightPorts.map((port) => (
                  <button
                    key={port.id}
                    onClick={() => setActivePort(port)}
                    style={{ left: port.x, top: port.y }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-300 ${
                      activePort?.id === port.id 
                        ? "bg-blue-500/30 scale-125 z-20" 
                        : "bg-black/80 hover:bg-blue-500/20"
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 rounded-full ${activePort?.id === port.id ? "bg-blue-400 scale-110" : "bg-blue-500 hotspot-pulse"}`} />
                  </button>
                ))}
              </div>
            </div>

            <p className="text-center text-xs text-gray-500 italic">
              *Clique nos pontos azuis para ver as especificações de cada conexão.
            </p>
          </div>

          {/* Details Overlay Panel */}
          <div className="lg:col-span-5 h-64 md:h-72 flex items-center">
            {activePort ? (
              <div className="w-full glass-panel rounded-3xl p-6 md:p-8 space-y-4 animate-fade-in relative border-indigo-500/20">
                <div className="absolute top-4 right-4 text-xs font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  Porta Ativa
                </div>
                <h3 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  {activePort.name}
                </h3>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                  {activePort.desc}
                </p>
                <div className="bg-black/40 rounded-xl p-3 border border-white/5">
                  <p className="text-[11px] text-gray-400 uppercase tracking-widest font-bold">Velocidade & Vídeo</p>
                  <p className="text-xs text-indigo-300 font-semibold mt-1">{activePort.specs}</p>
                </div>
              </div>
            ) : (
              <div className="w-full h-full border border-dashed border-gray-800 rounded-3xl flex flex-col items-center justify-center text-center p-6 text-gray-500">
                <svg className="w-12 h-12 text-gray-600 mb-4 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <h4 className="text-sm font-semibold text-gray-400">Interatividade de Conectividade</h4>
                <p className="text-xs text-gray-500 max-w-xs mt-1">
                  Selecione qualquer uma das conexões nas laterais para ler a documentação técnica integrada.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortsShowcase;
