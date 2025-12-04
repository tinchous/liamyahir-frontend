import React, { useState, useRef } from 'react';

const WorkWithUsView: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate sending email
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setFileName('');
      // Reset form visually would require controlled inputs for all fields, 
      // but for simulation, success state is enough.
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="py-20 animate-fade-in text-center max-w-2xl mx-auto">
        <div className="w-24 h-24 bg-neonGreen/20 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-neonGreen shadow-[0_0_20px_rgba(0,255,0,0.5)]">
          <i className="fas fa-check text-4xl text-neonGreen"></i>
        </div>
        <h2 className="text-4xl font-neon text-white mb-4">¡Postulación Enviada!</h2>
        <p className="text-xl text-gray-300 mb-8">
          Hemos recibido tu información correctamente. Se ha enviado un correo de confirmación a <span className="text-neonBlue">info@liamyahir.delivery</span>.
        </p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="px-8 py-3 bg-gray-800 border border-white text-white font-bold rounded-full hover:bg-white hover:text-black transition-all"
        >
          Enviar otra postulación
        </button>
      </div>
    );
  }

  return (
    <div className="py-12 animate-fade-in max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-neon text-white mb-4">TRABAJA CON <span className="text-neonGreen">NOSOTROS</span></h2>
        <p className="text-gray-300 text-lg">Únete al equipo con más energía del barrio.</p>
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-gray-700 shadow-neon-green">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Nombre Completo</label>
              <input type="text" required className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-neonGreen outline-none" />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">Teléfono</label>
              <input type="tel" required className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-neonGreen outline-none" />
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-2">Correo Electrónico</label>
            <input type="email" required className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-neonGreen outline-none" />
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-2">Área de Interés</label>
            <select className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-neonGreen outline-none">
              <option>Atención al Cliente</option>
              <option>Repositor / Depósito</option>
              <option>Delivery</option>
              <option>Caja</option>
              <option>Panadería / Rotisería</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-2">Cuéntanos sobre ti</label>
            <textarea rows={4} required className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-neonGreen outline-none resize-none"></textarea>
          </div>

          <div>
             <label className="block text-gray-400 text-sm mb-2">Adjuntar CV (PDF, DOC, TXT)</label>
             <div 
               onClick={() => fileInputRef.current?.click()}
               className="border-2 border-dashed border-gray-600 rounded-xl p-6 text-center cursor-pointer hover:border-neonGreen hover:bg-gray-800/30 transition-all"
             >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx,.txt"
                  className="hidden" 
                />
                <i className="fas fa-file-upload text-3xl text-gray-400 mb-2"></i>
                <p className="text-gray-300 font-medium">
                  {fileName ? <span className="text-neonGreen">{fileName}</span> : "Haz clic para subir tu archivo"}
                </p>
             </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg mt-4
              ${isLoading ? 'bg-gray-700 text-gray-400 cursor-wait' : 'bg-neonGreen text-black hover:bg-white hover:scale-[1.02] shadow-[0_0_15px_rgba(0,255,0,0.4)]'}
            `}
          >
            {isLoading ? (
              <><i className="fas fa-spinner animate-spin"></i> ENVIANDO...</>
            ) : (
              <><i className="fas fa-paper-plane"></i> ENVIAR POSTULACIÓN</>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default WorkWithUsView;