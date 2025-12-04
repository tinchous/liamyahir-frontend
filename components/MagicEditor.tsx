import React, { useState, useRef } from 'react';
import { editImageWithGemini } from '../services/geminiService';

const MagicEditor: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setSelectedImage(base64String);
        setResultImage(null); // Reset result when new image is picked
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!selectedImage || !prompt) return;

    setIsLoading(true);
    try {
      // Extract base64 data and mime type
      // Format: "data:image/jpeg;base64,..."
      const match = selectedImage.match(/^data:(.+);base64,(.+)$/);
      
      if (!match) {
        alert("Formato de imagen inválido.");
        return;
      }

      const mimeType = match[1];
      const base64Data = match[2];

      const editedImageData = await editImageWithGemini(base64Data, mimeType, prompt);

      if (editedImageData) {
        setResultImage(`data:image/png;base64,${editedImageData}`);
      } else {
        alert("No se pudo generar la imagen. Intenta de nuevo.");
      }
    } catch (error) {
      console.error(error);
      alert("Error al conectar con la IA.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-12 animate-fade-in relative overflow-hidden rounded-3xl border border-neonPurple/50 bg-black/40 backdrop-blur-sm p-8 shadow-neon-pink mt-12">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neonBlue via-neonPurple to-neonPink"></div>
      
      <div className="text-center mb-8">
        <h2 className="text-4xl font-neon text-white mb-2">EDITOR MÁGICO <span className="text-neonPurple">IA</span></h2>
        <p className="text-gray-300">Sube una foto y pídele a la IA que la edite usando Gemini Flash.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Input Section */}
        <div className="space-y-6">
          <div 
            className="border-2 border-dashed border-gray-600 rounded-xl p-8 text-center cursor-pointer hover:border-neonBlue hover:bg-gray-800/50 transition-all group"
            onClick={() => fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleImageUpload}
            />
            {selectedImage ? (
              <img src={selectedImage} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-lg" />
            ) : (
              <div className="text-gray-400 group-hover:text-white transition-colors">
                <i className="fas fa-cloud-upload-alt text-5xl mb-4 text-neonBlue"></i>
                <p>Haz clic para subir una imagen</p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-neonPink font-bold uppercase text-sm">Tu Deseo (Prompt)</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ej: Agrega un filtro retro, pon un sombrero al perro, haz que sea de noche..."
              className="w-full bg-black/60 border border-gray-700 rounded-lg p-4 text-white focus:border-neonPurple outline-none resize-none h-24"
            ></textarea>
          </div>

          <button
            onClick={handleEdit}
            disabled={!selectedImage || !prompt || isLoading}
            className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg
              ${!selectedImage || !prompt || isLoading 
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-neonPurple to-neonPink text-white hover:scale-[1.02] shadow-[0_0_20px_rgba(188,19,254,0.4)]'
              }`}
          >
            {isLoading ? (
              <><i className="fas fa-magic animate-spin"></i> HACIENDO MAGIA...</>
            ) : (
              <><i className="fas fa-wand-magic-sparkles"></i> EDITAR CON IA</>
            )}
          </button>
        </div>

        {/* Result Section */}
        <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800 h-full flex flex-col items-center justify-center min-h-[400px]">
          {resultImage ? (
            <div className="animate-fade-in text-center">
              <h3 className="text-neonGreen font-bold mb-4 text-xl"><i className="fas fa-check-circle"></i> ¡Resultado Listo!</h3>
              <img src={resultImage} alt="Edited Result" className="max-w-full rounded-lg shadow-[0_0_20px_rgba(0,255,0,0.3)] mb-4" />
              <a 
                href={resultImage} 
                download="liam-yahir-magic-edit.png"
                className="inline-block px-6 py-2 bg-gray-800 text-white rounded-full hover:bg-white hover:text-black transition-all border border-gray-600"
              >
                <i className="fas fa-download mr-2"></i> Descargar
              </a>
            </div>
          ) : (
            <div className="text-gray-600 text-center">
              <i className="fas fa-image text-6xl mb-4 opacity-30"></i>
              <p>Aquí aparecerá tu imagen editada</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MagicEditor;