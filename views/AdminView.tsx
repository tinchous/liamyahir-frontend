
import React, { useState, useEffect } from 'react';
import { productService } from '../services/productService';
import { localImages } from '../services/imageDatabase';
import { Product } from '../types';

interface AdminViewProps {
  onProductsUpdated: (products: Product[]) => void;
}

const AdminView: React.FC<AdminViewProps> = ({ onProductsUpdated }) => {
  const [jsonInput, setJsonInput] = useState('');
  const [status, setStatus] = useState<{msg: string, type: 'success' | 'error' | ''}>({ msg: '', type: '' });
  const [currentProducts, setCurrentProducts] = useState<Product[]>([]);

  useEffect(() => {
    const prods = productService.getProducts();
    setCurrentProducts(prods);
    setJsonInput(JSON.stringify(prods, null, 2));
  }, []);

  const handleSave = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      
      if (!Array.isArray(parsed)) {
        throw new Error("El formato debe ser una lista (Array) de productos [ ... ]");
      }

      const isValid = parsed.every(p => p.id && p.name && p.price && p.category);
      if (!isValid) {
        throw new Error("Algunos productos faltan campos obligatorios (id, name, price, category).");
      }

      productService.saveProducts(parsed);
      onProductsUpdated(parsed);
      setCurrentProducts(parsed);
      setStatus({ msg: '¡Base de datos actualizada correctamente!', type: 'success' });
    } catch (e: any) {
      setStatus({ msg: `Error: ${e.message}`, type: 'error' });
    }
  };

  const handleReset = () => {
    if(window.confirm("¿Restaurar productos de demostración? Se borrarán tus cambios.")) {
      const defaults = productService.resetToDefault();
      setJsonInput(JSON.stringify(defaults, null, 2));
      onProductsUpdated(defaults);
      setCurrentProducts(defaults);
      setStatus({ msg: 'Datos restaurados a Demo.', type: 'success' });
    }
  };

  const handleAutoImageMap = () => {
    let matchCount = 0;
    const updatedProducts = currentProducts.map(p => {
      // Strategy 1: Exact Barcode Match (ID matching filename start)
      // e.g. ID: 7730... matches "7730....jpg"
      const idStr = String(p.id).trim();
      const idMatch = localImages.find(img => img.startsWith(idStr));
      
      if (idMatch) {
        matchCount++;
        return { ...p, image: `images/${idMatch}` };
      }

      // Strategy 2: Name Fuzzy Match
      // Clean name: "Coca Cola 1.5L" -> "coca-cola-1.5l"
      const slug = p.name.toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Remove accents
        .replace(/[^a-z0-9]/g, ' ') // Replace special chars with space
        .trim()
        .split(' ')
        .filter(w => w.length > 1) // Remove single chars
        .join('-');

      // Try to find key parts in filenames
      const nameParts = slug.split('-');
      const potentialMatch = localImages.find(img => {
        const cleanImg = img.toLowerCase();
        // Matches if ALL significant parts of product name are in filename
        // We are lenient: if 3 or more keywords match, or all if less than 3
        const matches = nameParts.filter(part => cleanImg.includes(part));
        const threshold = Math.min(nameParts.length, 3);
        return matches.length >= threshold && matches.length > 0;
      });

      if (potentialMatch) {
        matchCount++;
        return { ...p, image: `images/${potentialMatch}` };
      }

      // Keep existing image if no match found
      return p;
    });

    if (matchCount > 0) {
      setJsonInput(JSON.stringify(updatedProducts, null, 2));
      productService.saveProducts(updatedProducts);
      onProductsUpdated(updatedProducts);
      setCurrentProducts(updatedProducts);
      setStatus({ msg: `¡Se asignaron ${matchCount} imágenes automáticamente!`, type: 'success' });
    } else {
      setStatus({ msg: 'No se encontraron nuevas coincidencias automáticas. Asegúrate de que los nombres de archivo en images/ coincidan con los IDs o nombres.', type: 'error' });
    }
  };

  return (
    <div className="py-12 animate-fade-in max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8 border-b border-gray-700 pb-4">
        <div>
          <h2 className="text-4xl font-neon text-white">PANEL <span className="text-neonBlue">ADMIN</span></h2>
          <p className="text-gray-400">Gestión de Base de Datos de Productos</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold text-white">{currentProducts.length}</p>
          <p className="text-xs text-gray-500">Productos Activos</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Instructions */}
        <div className="space-y-6">
          <div className="bg-cardBg p-6 rounded-xl border border-gray-700">
            <h3 className="text-neonPink font-bold mb-4">Gestión de Imágenes</h3>
            <p className="text-sm text-gray-300 mb-4">
              Para que las imágenes funcionen, asegúrate de crear una carpeta llamada <code>images</code> en la raíz de tu proyecto y colocar allí los archivos `.jpg`.
            </p>
            <button 
              onClick={handleAutoImageMap}
              className="w-full py-3 bg-gradient-to-r from-neonPurple to-neonBlue text-white font-bold rounded-lg shadow-lg hover:scale-105 transition-all"
            >
              <i className="fas fa-magic mr-2"></i> Auto-Asignar Imágenes
            </button>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Busca coincidencias por Código de Barras (ID) o Nombre del producto.
            </p>
          </div>

          <div className="bg-cardBg p-6 rounded-xl border border-gray-700">
            <h3 className="text-neonPink font-bold mb-4">Instrucciones JSON</h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-300 text-sm">
              <li>Pega tu lista de productos JSON en el editor.</li>
              <li>Presiona <strong>Guardar Cambios</strong>.</li>
            </ol>
          </div>
          
          <button 
            onClick={handleReset}
            className="w-full py-3 bg-gray-800 text-gray-400 hover:text-white border border-gray-700 hover:bg-red-900/30 hover:border-red-500 rounded-lg transition-all"
          >
            <i className="fas fa-undo mr-2"></i> Restaurar Datos Demo
          </button>
        </div>

        {/* Editor */}
        <div className="lg:col-span-2">
          {status.msg && (
            <div className={`mb-4 p-4 rounded-lg flex items-center gap-2 ${status.type === 'success' ? 'bg-green-900/30 text-green-400 border border-green-600' : 'bg-red-900/30 text-red-400 border border-red-600'}`}>
              <i className={`fas ${status.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
              {status.msg}
            </div>
          )}

          <div className="relative">
            <div className="absolute top-0 right-0 bg-gray-800 text-xs text-gray-400 px-3 py-1 rounded-bl-lg rounded-tr-lg border-l border-b border-gray-700">JSON EDITOR</div>
            <textarea 
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              className="w-full h-[500px] bg-[#0a0a12] border border-gray-700 rounded-xl p-4 font-mono text-sm text-green-400 focus:border-neonBlue outline-none shadow-inner"
              spellCheck="false"
            ></textarea>
          </div>

          <div className="flex gap-4 mt-4">
             <button 
              onClick={handleSave}
              className="flex-1 py-4 bg-neonBlue text-black font-bold text-xl rounded-xl shadow-neon-blue hover:bg-white transition-all"
            >
              <i className="fas fa-save mr-2"></i> GUARDAR CAMBIOS
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminView;
