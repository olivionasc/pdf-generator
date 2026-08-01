import { useState } from 'react';
import { FileText, Download, Loader2 } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { faker } from '@faker-js/faker';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

const MAX_PAGES = 50;
const MAX_QUANTITY = 20;

function App() {
  const [pages, setPages] = useState<number>(1);
  const [quantity, setQuantity] = useState<number>(1);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const generateRandomPdf = (pdfDoc: jsPDF, numPages: number) => {
    for (let i = 0; i < numPages; i++) {
      if (i > 0) pdfDoc.addPage();
      
      // Title
      pdfDoc.setFontSize(22);
      pdfDoc.text(faker.lorem.words(3).toUpperCase(), 20, 20);
      
      // Subtitle
      pdfDoc.setFontSize(16);
      pdfDoc.text(faker.company.catchPhrase(), 20, 30);
      
      // Paragraphs
      pdfDoc.setFontSize(12);
      let y = 45;
      for (let p = 0; p < 5; p++) {
        const paragraph = faker.lorem.paragraph(5);
        const splitText = pdfDoc.splitTextToSize(paragraph, 170);
        pdfDoc.text(splitText, 20, y);
        y += splitText.length * 7 + 10;
        
        if (y > 270) break; // Avoid writing off page
      }

      // Page number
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
      alert('Ocorreu um erro ao gerar os arquivos.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-950 flex flex-col items-center justify-center p-6 text-green-50 font-sans">
      <main className="bg-green-900 border border-green-700 shadow-2xl rounded-2xl p-8 max-w-md w-full">
        <div className="flex items-center justify-center mb-6 text-green-400">
          <FileText size={48} />
        </div>
        
        <h1 className="text-3xl font-bold text-center text-green-50 mb-2">
          Gerador de PDF
        </h1>
        <p className="text-green-300 text-center mb-8 text-sm">
          Crie arquivos PDF com texto aleatório instantaneamente.
        </p>
        
        <div className="space-y-6">
          {/* Páginas por PDF */}
          <div>
            <label className="block text-green-100 font-medium mb-2">
              Páginas por PDF (Máx: {MAX_PAGES})
            </label>
            <input 
              type="number" 
              min="1" 
              max={MAX_PAGES} 
              value={pages}
              onChange={(e) => setPages(Number(e.target.value))}
              className="w-full bg-green-950 border border-green-700 text-green-50 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
            />
          </div>
          
          {/* Quantidade de PDFs */}
          <div>
            <label className="block text-green-100 font-medium mb-2">
              Quantidade de PDFs (Máx: {MAX_QUANTITY})
            </label>
            <input 
              type="number" 
              min="1" 
              max={MAX_QUANTITY} 
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full bg-green-950 border border-green-700 text-green-50 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
            />
          </div>
          
          <button 
            onClick={handleGenerate}
            disabled={isGenerating || pages < 1 || quantity < 1}
            className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Gerando...
              </>
            ) : (
              <>
                <Download size={20} />
                Gerar e Baixar
              </>
            )}
          </button>
        </div>
      </main>

      <footer className="mt-8 text-green-500 text-sm">
        Projeto para geração de dados fictícios.
      </footer>
    </div>
  );
}

export default App;
