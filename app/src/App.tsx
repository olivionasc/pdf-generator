import { useState, useEffect } from 'react';
import { jsPDF } from 'jspdf';
import { faker } from '@faker-js/faker';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

const MAX_PAGES = 50;
const MAX_QUANTITY = 20;

function DesktopIcon({ icon, name }: { icon: string; name: string }) {
  return (
    <div className="flex flex-col items-center justify-start w-[75px] h-[75px] p-[2px] mb-1 hover:bg-[#316ac5] hover:bg-opacity-40 rounded-[2px] cursor-pointer group">
      <div className="text-[32px] leading-[32px] mb-1 filter drop-shadow-md select-none">{icon}</div>
      <div className="text-white text-[11px] text-center xp-text-shadow leading-[1.1] group-hover:bg-[#316ac5] px-1 line-clamp-2">
        {name}
      </div>
    </div>
  );
}

function App() {
  const [pages, setPages] = useState<number>(1);
  const [quantity, setQuantity] = useState<number>(1);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const generateRandomPdf = (pdfDoc: jsPDF, numPages: number) => {
    for (let i = 0; i < numPages; i++) {
      if (i > 0) pdfDoc.addPage();
      
      pdfDoc.setFontSize(22);
      pdfDoc.text(faker.lorem.words(3).toUpperCase(), 20, 20);
      
      pdfDoc.setFontSize(16);
      pdfDoc.text(faker.company.catchPhrase(), 20, 30);
      
      pdfDoc.setFontSize(12);
      let y = 45;
      for (let p = 0; p < 5; p++) {
        const paragraph = faker.lorem.paragraph(5);
        const splitText = pdfDoc.splitTextToSize(paragraph, 170);
        pdfDoc.text(splitText, 20, y);
        y += splitText.length * 7 + 10;
        if (y > 270) break;
      }

      pdfDoc.setFontSize(10);
      pdfDoc.text(`Página ${i + 1}`, 100, 290, { align: 'center' });
    }
    return pdfDoc;
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    try {
      const validPages = Math.min(Math.max(1, pages), MAX_PAGES);
      const validQuantity = Math.min(Math.max(1, quantity), MAX_QUANTITY);
      
      if (validQuantity === 1) {
        const doc = new jsPDF();
        generateRandomPdf(doc, validPages);
        doc.save(`documento-aleatorio-${faker.string.alphanumeric(4)}.pdf`);
      } else {
        const zip = new JSZip();
        
        for (let i = 0; i < validQuantity; i++) {
          const doc = new jsPDF();
          generateRandomPdf(doc, validPages);
          const pdfBlob = doc.output('blob');
          zip.file(`documento-${i + 1}.pdf`, pdfBlob);
        }
        
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        saveAs(zipBlob, 'documentos-gerados.zip');
      }
    } catch (error) {
      console.error('Erro ao gerar PDFs:', error);
      alert('Não foi possível gerar os PDFs.\nVerifique os valores informados e tente novamente.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full h-full overflow-hidden bg-[#004e98] bg-cover bg-center select-none flex flex-col font-['Tahoma'] text-[11px]" style={{ backgroundImage: "url('/xp-wallpaper.webp')" }}>
      
      {/* Desktop Area */}
      <div className="flex-1 relative z-0 p-[5px]">
        {/* Desktop Icons */}
        <div className="flex flex-col flex-wrap h-full gap-1 w-[80px]">
          <DesktopIcon name="Meus documentos" icon="📁" />
          <DesktopIcon name="Meu computador" icon="💻" />
          <DesktopIcon name="Meus locais de rede" icon="🌐" />
          <DesktopIcon name="Lixeira" icon="🗑️" />
          <DesktopIcon name="Internet Explorer" icon="🌍" />
        </div>

        {/* Floating App Window */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[420px] max-w-[95vw] bg-[#ece9d8] shadow-[2px_2px_15px_rgba(0,0,0,0.5)] border border-[#004e00] rounded-t-[8px] flex flex-col z-10 animate-in fade-in duration-200">
          
          {/* Title Bar */}
          <div className="xp-title-bar h-[25px] flex justify-between items-center px-[3px] rounded-t-[7px] text-white select-none">
            <div className="flex items-center gap-[4px] font-bold text-[12px] ml-[2px]">
              <span className="text-[14px] leading-none">📄</span>
              <span className="drop-shadow-md tracking-wide" style={{ color: 'white', fontWeight: 'bold', WebkitTextStroke: '0.5px black', textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000' }}>Gerador de PDFs</span>
            </div>
            <div className="flex gap-[2px] mr-[2px]">
              <button className="w-[21px] h-[21px] bg-[#d4d0c8] text-black font-bold text-[10px] flex items-center justify-center xp-border active:xp-border-pressed hover:bg-[#e4e0d8] focus:outline-none rounded-[2px] leading-none pb-[5px]">_</button>
              <button className="w-[21px] h-[21px] bg-[#d4d0c8] text-black font-bold text-[12px] flex items-center justify-center xp-border active:xp-border-pressed hover:bg-[#e4e0d8] focus:outline-none rounded-[2px] leading-none">□</button>
              <button className="w-[21px] h-[21px] bg-[#e81123] text-white font-bold text-[14px] flex items-center justify-center xp-button-red rounded-[2px] hover:bg-[#f23343] active:border-[#8a0a14] active:border-r-[#ff8c8c] active:border-b-[#ff8c8c] focus:outline-none leading-none pb-[2px]">×</button>
            </div>
          </div>

          {/* Menu Bar (Classic) */}
          <div className="flex gap-[10px] text-[11px] border-b border-[#aca899] bg-[#ece9d8] px-[4px] py-[2px] shadow-[0_1px_0_#fff]">
            <span className="hover:bg-[#316ac5] hover:text-white px-[4px] cursor-pointer">Arquivo</span>
            <span className="hover:bg-[#316ac5] hover:text-white px-[4px] cursor-pointer">Editar</span>
            <span className="hover:bg-[#316ac5] hover:text-white px-[4px] cursor-pointer">Exibir</span>
            <span className="hover:bg-[#316ac5] hover:text-white px-[4px] cursor-pointer">Ajuda</span>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 p-[12px] bg-[#ece9d8] text-black flex flex-col gap-[15px]">
            <div className="flex items-center gap-[10px]">
              <div className="text-[32px] text-green-700 leading-none">📄</div>
              <div>
                <h1 className="font-bold text-[13px] leading-tight text-white">Gerador de PDFs</h1>
                <p className="text-[11px] text-gray-700 mt-[2px]">Crie arquivos PDF com texto aleatório instantaneamente.</p>
              </div>
            </div>

            <div className="flex flex-col gap-[12px]">
              <div className="flex flex-col gap-[3px]">
                <label className="text-[11px]">
                  Páginas por PDF (Máx. {MAX_PAGES})
                </label>
                <input 
                  type="number" 
                  min="1" 
                  max={MAX_PAGES} 
                  value={pages}
                  onChange={(e) => setPages(Number(e.target.value))}
                  className="xp-input px-[4px] h-[21px] w-[120px] text-[11px] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-[3px]">
                <label className="text-[11px]">
                  Quantidade de PDFs (Máx. {MAX_QUANTITY})
                </label>
                <input 
                  type="number" 
                  min="1" 
                  max={MAX_QUANTITY} 
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="xp-input px-[4px] h-[21px] w-[120px] text-[11px] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end pt-[8px] border-t border-[#aca899] relative mt-[5px] shadow-[inset_0_1px_#fff]">
              <button 
                onClick={handleGenerate}
                disabled={isGenerating || pages < 1 || quantity < 1}
                className="xp-border active:xp-border-pressed px-[12px] h-[23px] font-bold text-[11px] flex items-center gap-[4px] disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-[1px] focus:ring-black"
                style={{ 
                  background: 'linear-gradient(to bottom, #349e49 0%, #218033 100%)',
                  color: '#ffffff'
                }}
              >
                {isGenerating ? 'Gerando...' : '💾 Gerar e Baixar'}
              </button>
            </div>
          </div>

          {/* Status Bar */}
          <div className="bg-[#ece9d8] border-t border-[#aca899] text-[10px] text-gray-600 px-[4px] h-[20px] flex justify-between items-center shadow-[inset_0_1px_#fff]">
            <span>Projeto para geração de dados fictícios.</span>
            <span className="border-l border-[#aca899] shadow-[inset_1px_0_#fff] pl-[6px] h-[14px] flex items-center">v1.0</span>
          </div>

        </div>
      </div>

      {/* Taskbar */}
      <div className="xp-taskbar h-[30px] w-full z-50 flex items-center justify-between text-white shadow-[0_-1px_3px_rgba(0,0,0,0.4)] select-none">
        
        {/* Start Button & Active App */}
        <div className="flex items-center h-full">
          <button className="xp-start-button h-full px-[12px] flex items-center gap-[4px] rounded-r-[15px] italic font-bold text-white border-r border-[#218033] hover:brightness-110 active:brightness-90 transition-all focus:outline-none">
            <span className="text-[16px] not-italic filter drop-shadow-md leading-none">⊞</span>
            <span className="text-[13px] tracking-wide pr-[4px] pt-[2px]">Iniciar</span>
          </button>
          
          <div className="flex items-center gap-[4px] bg-[#1a4bb3] border border-[#0d2a6c] border-t-[#477ef2] border-l-[#477ef2] h-[22px] px-[8px] ml-[8px] rounded-[2px] shadow-[inset_0_-1px_2px_rgba(0,0,0,0.3)] text-[11px] font-bold text-white cursor-default hover:bg-[#2052c0]">
            <span className="text-[13px] leading-none">📄</span>
            <span className="truncate max-w-[150px]">Gerador de PDFs</span>
          </div>
        </div>

        {/* System Tray */}
        <div className="flex items-center h-full bg-[#0f8bfd] border-l border-[#0a5cc9] px-[8px] gap-[6px] shadow-[inset_1px_0_#49a5ff] text-[11px]">
          <div className="flex gap-[4px] opacity-90 items-center text-[12px]">
            <span>🛡️</span>
            <span>🔉</span>
            <span>🌐</span>
          </div>
          <div className="mx-[2px] font-bold">PT</div>
          <div className="font-sans px-[2px]">{time}</div>
        </div>
      </div>

    </div>
  );
}

export default App;
