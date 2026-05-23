import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";

const Customizer = () => {
  // Option lists
  const chips = [
    { id: "m4", name: "M4 (10-core CPU, 10-core GPU)", price: 0, desc: "Ideal para produtividade diária e tarefas criativas leves." },
    { id: "m4pro", name: "M4 Pro (12-core CPU, 16-core GPU)", price: 400, desc: "Perfeito para desenvolvedores, designers e edição de vídeo profissional." },
    { id: "m4max", name: "M4 Max (14-core CPU, 30-core GPU)", price: 900, desc: "Desempenho monstruoso para renderização 3D pesada e IA local." }
  ];

  const colors = [
    { id: "spaceblack", name: "Preto-espacial", hex: "#2e3033", image: "/Images/highlight-1.0.jpg" },
    { id: "silver", name: "Prateado", hex: "#e3e4e6", image: "/Images/highlight-2.1.jpg" }
  ];

  // State
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedChip, setSelectedChip] = useState(chips[0]);
  const [selectedRam, setSelectedRam] = useState(16);
  const [selectedStorage, setSelectedStorage] = useState(512);
  const [totalPrice, setTotalPrice] = useState(1599);
  
  // Ref for animating price
  const priceRef = useRef(null);

  // Available configurations based on chip
  const getAvailableRam = () => {
    if (selectedChip.id === "m4") return [16, 24, 32];
    if (selectedChip.id === "m4pro") return [24, 48, 64];
    return [36, 48, 64, 128]; // M4 Max options
  };

  const getAvailableStorage = () => {
    if (selectedChip.id === "m4") return [512, 1024, 2048];
    if (selectedChip.id === "m4pro") return [512, 1024, 2048, 4096];
    return [1024, 2048, 4096, 8192]; // M4 Max options
  };

  // Adjust selections if invalid after chip change
  useEffect(() => {
    const validRams = getAvailableRam();
    if (!validRams.includes(selectedRam)) {
      setSelectedRam(validRams[0]);
    }
    const validStorages = getAvailableStorage();
    if (!validStorages.includes(selectedStorage)) {
      setSelectedStorage(validStorages[0]);
    }
  }, [selectedChip]);

  // Calculate Price
  useEffect(() => {
    let price = 1599; // Base price

    // Chip pricing
    price += selectedChip.price;

    // RAM pricing
    if (selectedChip.id === "m4") {
      if (selectedRam === 24) price += 200;
      if (selectedRam === 32) price += 400;
    } else if (selectedChip.id === "m4pro") {
      if (selectedRam === 48) price += 300;
      if (selectedRam === 64) price += 500;
    } else if (selectedChip.id === "m4max") {
      if (selectedRam === 48) price += 100;
      if (selectedRam === 64) price += 300;
      if (selectedRam === 128) price += 800;
    }

    // Storage pricing
    const baseStorage = selectedChip.id === "m4max" ? 1024 : 512;
    const currentStorage = selectedStorage;
    const diff = currentStorage - baseStorage;
    if (diff > 0) {
      if (diff === 512) price += 200; // 512 to 1TB
      else if (diff === 1536) price += 600; // 512 to 2TB
      else if (diff === 3584) price += 1200; // 512 to 4TB
      else if (diff === 7680) price += 2200; // 512 to 8TB
      else if (diff === 1024 && baseStorage === 1024) price += 400; // 1TB to 2TB
      else if (diff === 3072 && baseStorage === 1024) price += 1000; // 1TB to 4TB
      else if (diff === 7168 && baseStorage === 1024) price += 2000; // 1TB to 8TB
    }

    // Animate Price Count Up
    const currentPriceObj = { val: totalPrice };
    gsap.to(currentPriceObj, {
      val: price,
      duration: 0.8,
      ease: "power2.out",
      onUpdate: () => {
        if (priceRef.current) {
          priceRef.current.innerText = `$${Math.round(currentPriceObj.val).toLocaleString("en-US")}.00`;
        }
      }
    });

    setTotalPrice(price);
  }, [selectedChip, selectedRam, selectedStorage]);

  const handleOrder = () => {
    alert(`Obrigado pela preferência! MacBook Pro customizado com sucesso:\n- Cor: ${selectedColor.name}\n- Chip: ${selectedChip.name}\n- RAM: ${selectedRam}GB\n- SSD: ${selectedStorage >= 1024 ? `${selectedStorage / 1024}TB` : `${selectedStorage}GB`}\n\nPreço total: $${totalPrice.toLocaleString("en-US")}.00\n\nNate Aix e o time Vibe Coding Elite agradecem! 🚀`);
  };

  return (
    <section id="customizer-section" className="w-full bg-black py-24 text-white">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Section Title */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-indigo-200 to-white bg-clip-text text-transparent">
            Personalize o seu MacBook Pro.
          </h2>
          <p className="text-gray-400 text-lg md:text-xl">
            Escolha os componentes ideais para o seu fluxo de trabalho.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Visual Preview (Sticky) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
            <div className="glass-panel rounded-3xl p-6 flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-radial-gradient from-indigo-500/10 via-transparent to-transparent opacity-60 pointer-events-none" />
              
              {/* Device Image Wrapper */}
              <div className="w-full max-w-sm aspect-square flex items-center justify-center relative transition-transform duration-500 group-hover:scale-105">
                {/* Fallback rendering of color gradients based on Selection */}
                <div className={`w-[280px] h-[180px] rounded-t-2xl border-4 relative flex items-center justify-center transition-all duration-500 ${selectedColor.id === "spaceblack" ? "border-gray-800 bg-[#1d1d1f]" : "border-gray-300 bg-gray-200"}`}>
                  <div className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">MacBook Pro</div>
                  
                  {/* Apple logo glow */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-25">
                    <svg className="w-12 h-12 fill-white" viewBox="0 0 24 24">
                      <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,22C14.32,22.05 13.89,21.24 12.37,21.24C10.84,21.24 10.37,21.97 9.1,22C7.79,22.05 6.8,20.68 5.96,19.5C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.1,16.67C20.08,16.74 19.67,18.11 18.71,19.5M15.97,4.17C16.63,3.37 17.07,2.28 16.95,1C16,1.04 14.9,1.6 14.24,2.38C13.68,3.04 13.19,4.14 13.34,5.39C14.39,5.47 15.4,4.88 15.97,4.17Z" />
                    </svg>
                  </div>
                  {/* Keyboard area/hinge */}
                  <div className={`absolute bottom-0 w-[320px] h-[12px] rounded-full translate-y-[6px] border-t ${selectedColor.id === "spaceblack" ? "bg-gray-900 border-gray-700" : "bg-gray-400 border-gray-300"}`} />
                </div>
              </div>
              
              {/* Details banner */}
              <div className="w-full text-center mt-6">
                <span className="text-xs uppercase tracking-widest text-indigo-400 font-bold">Resumo da Configuração</span>
                <h3 className="text-xl font-bold mt-1 text-white">MacBook Pro 14″</h3>
                <p className="text-sm text-gray-400 mt-2">
                  Cor: <span className="text-white font-medium">{selectedColor.name}</span>
                </p>
                <p className="text-sm text-gray-400">
                  Processador: <span className="text-white font-medium">{selectedChip.id.toUpperCase()}</span>
                </p>
                <p className="text-sm text-gray-400">
                  Memória: <span className="text-white font-medium">{selectedRam} GB</span>
                </p>
                <p className="text-sm text-gray-400">
                  SSD: <span className="text-white font-medium">{selectedStorage >= 1024 ? `${selectedStorage / 1024} TB` : `${selectedStorage} GB`}</span>
                </p>
              </div>
            </div>

            {/* Price Panel */}
            <div className="glass-panel rounded-3xl p-6 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-xl pointer-events-none" />
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">Preço Total Estimado</p>
                  <div ref={priceRef} className="text-3xl md:text-4xl font-extrabold text-white glow-text-blue mt-1">
                    $1,599.00
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">Ou parcelado em</p>
                  <p className="text-sm font-semibold text-blue-400 mt-1">12x de ${(totalPrice / 12).toFixed(2)}</p>
                </div>
              </div>
              
              <button 
                id="btn-order-mac"
                onClick={handleOrder}
                className="w-full py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white font-bold rounded-2xl transition duration-300 transform hover:scale-[1.02] shadow-[0_0_25px_rgba(99,102,241,0.4)]"
              >
                Encomendar com Nate Aix
              </button>
              <p className="text-[10px] text-center text-gray-500">
                Frete grátis com entrega estimada em 2-3 dias úteis.
              </p>
            </div>
          </div>

          {/* Right Column: Customization Options */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Color Option */}
            <div className="space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">1. Escolha a Cor</span>
              <h3 className="text-xl font-bold">Acabamento.</h3>
              <div className="grid grid-cols-2 gap-4">
                {colors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColor(color)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border text-left transition duration-200 ${selectedColor.id === color.id ? "border-blue-500 bg-blue-500/5 shadow-[0_0_15px_rgba(59,130,246,0.15)]" : "border-gray-800 hover:border-gray-700 bg-transparent"}`}
                  >
                    <div 
                      className="w-6 h-6 rounded-full border border-white/20"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div>
                      <p className="font-semibold text-sm">{color.name}</p>
                      <p className="text-xs text-gray-400">Preto-Espacial / Prata</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Chip Option */}
            <div className="space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">2. Selecione o Processador</span>
              <h3 className="text-xl font-bold">Chip de Silicone da Apple.</h3>
              <div className="flex flex-col gap-4">
                {chips.map((chip) => (
                  <button
                    key={chip.id}
                    onClick={() => setSelectedChip(chip)}
                    className={`p-5 rounded-2xl border text-left transition duration-200 relative overflow-hidden ${selectedChip.id === chip.id ? "border-blue-500 bg-blue-500/5 shadow-[0_0_15px_rgba(59,130,246,0.15)]" : "border-gray-800 hover:border-gray-700 bg-transparent"}`}
                  >
                    {chip.price > 0 && (
                      <span className="absolute top-4 right-4 bg-indigo-500/20 text-indigo-300 text-xs font-bold px-2.5 py-1 rounded-full border border-indigo-500/30">
                        + ${chip.price}
                      </span>
                    )}
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${chip.id === 'm4' ? 'bg-gradient-to-r from-teal-400 to-blue-500 text-black' : chip.id === 'm4pro' ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white' : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'}`}>
                        {chip.id.toUpperCase()}
                      </div>
                      <h4 className="font-bold text-base">{chip.name}</h4>
                    </div>
                    <p className="text-xs text-gray-400 mt-2 max-w-xl">{chip.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* RAM Option */}
            <div className="space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">3. Escolha a Memória Unificada</span>
              <h3 className="text-xl font-bold">Memória.</h3>
              <p className="text-xs text-gray-400 -mt-2">A memória unificada integrada ao chip oferece maior largura de banda e latência ultrabaixa.</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {getAvailableRam().map((ram) => {
                  let extraPrice = 0;
                  if (selectedChip.id === "m4") {
                    if (ram === 24) extraPrice = 200;
                    if (ram === 32) extraPrice = 400;
                  } else if (selectedChip.id === "m4pro") {
                    if (ram === 48) extraPrice = 300;
                    if (ram === 64) extraPrice = 500;
                  } else if (selectedChip.id === "m4max") {
                    if (ram === 48) extraPrice = 100;
                    if (ram === 64) extraPrice = 300;
                    if (ram === 128) extraPrice = 800;
                  }
                  
                  return (
                    <button
                      key={ram}
                      onClick={() => setSelectedRam(ram)}
                      className={`p-4 rounded-2xl border text-center transition duration-200 flex flex-col justify-center items-center h-24 ${selectedRam === ram ? "border-blue-500 bg-blue-500/5 shadow-[0_0_15px_rgba(59,130,246,0.15)]" : "border-gray-800 hover:border-gray-700 bg-transparent"}`}
                    >
                      <span className="font-bold text-lg">{ram} GB</span>
                      {extraPrice > 0 ? (
                        <span className="text-xs text-blue-400 mt-1 font-semibold">+ ${extraPrice}</span>
                      ) : (
                        <span className="text-xs text-gray-500 mt-1">Incluso</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Storage Option */}
            <div className="space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">4. Armazenamento SSD</span>
              <h3 className="text-xl font-bold">Armazenamento.</h3>
              <p className="text-xs text-gray-400 -mt-2">Armazenamento em SSD de altíssima velocidade para abrir projetos e arquivos em instantes.</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {getAvailableStorage().map((storage) => {
                  let extraPrice = 0;
                  const baseStorage = selectedChip.id === "m4max" ? 1024 : 512;
                  const diff = storage - baseStorage;
                  if (diff > 0) {
                    if (diff === 512) extraPrice = 200;
                    else if (diff === 1536) extraPrice = 600;
                    else if (diff === 3584) extraPrice = 1200;
                    else if (diff === 7680) extraPrice = 2200;
                    else if (diff === 1024 && baseStorage === 1024) extraPrice = 400;
                    else if (diff === 3072 && baseStorage === 1024) extraPrice = 1000;
                    else if (diff === 7168 && baseStorage === 1024) extraPrice = 2000;
                  }

                  return (
                    <button
                      key={storage}
                      onClick={() => setSelectedStorage(storage)}
                      className={`p-4 rounded-2xl border text-center transition duration-200 flex flex-col justify-center items-center h-24 ${selectedStorage === storage ? "border-blue-500 bg-blue-500/5 shadow-[0_0_15px_rgba(59,130,246,0.15)]" : "border-gray-800 hover:border-gray-700 bg-transparent"}`}
                    >
                      <span className="font-bold text-lg">
                        {storage >= 1024 ? `${storage / 1024} TB` : `${storage} GB`}
                      </span>
                      {extraPrice > 0 ? (
                        <span className="text-xs text-blue-400 mt-1 font-semibold">+ ${extraPrice}</span>
                      ) : (
                        <span className="text-xs text-gray-500 mt-1">Incluso</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Customizer;
