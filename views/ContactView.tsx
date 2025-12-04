import React, { useState } from 'react';

const ContactView: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate sending email
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="py-12 animate-fade-in max-w-5xl mx-auto">
      <h2 className="text-5xl font-neon text-center text-white mb-12">CONTACTO</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-neonBlue/20 flex items-center justify-center text-neonBlue text-3xl border border-neonBlue">
              <i className="fas fa-map-marked-alt"></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Ubicación</h3>
              <p className="text-gray-400">Av. Alejandro Fiol de PEreda 1251, Reducto</p>
              <p className="text-sm text-gray-500">Estacionamiento gratuito</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-neonGreen/20 flex items-center justify-center text-neonGreen text-3xl border border-neonGreen">
              <i className="fab fa-whatsapp"></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">WhatsApp</h3>
              <p className="text-gray-400">+598 92 308 828</p>
              <p className="text-sm text-gray-500">Respondemos al instante</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-neonPink/20 flex items-center justify-center text-neonPink text-3xl border border-neonPink">
              <i className="fas fa-envelope-open-text"></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Email</h3>
              <p className="text-gray-400">info@liamyahir.delivery</p>
              <p className="text-sm text-gray-500">Para proveedores y reclamos</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass-panel p-8 rounded-2xl border border-gray-700">
          {isSuccess ? (
            <div className="text-center py-10">
               <div className="w-20 h-20 bg-neonBlue/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-neonBlue">
                <i className="fas fa-check text-3xl text-neonBlue"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">¡Mensaje Enviado!</h3>
              <p className="text-gray-400 mb-6">Hemos enviado una copia a info@liamyahir.delivery.</p>
              <button 
                onClick={() => setIsSuccess(false)}
                className="text-neonBlue hover:text-white underline"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <>
              <h3 className="text-2xl font-bold text-white mb-6">Envíanos un mensaje</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" required placeholder="Nombre" className="bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-neonBlue outline-none w-full" />
                  <input type="tel" required placeholder="Teléfono" className="bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-neonBlue outline-none w-full" />
                </div>
                <input type="email" required placeholder="Email" className="bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-neonBlue outline-none w-full" />
                <textarea required placeholder="Mensaje" rows={4} className="bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-neonBlue outline-none w-full"></textarea>
                <button 
                  type="submit" 
                  disabled={isLoading}
                  className={`w-full py-3 rounded-lg font-bold transition-colors shadow-neon-blue
                    ${isLoading ? 'bg-gray-700 text-gray-400 cursor-wait' : 'bg-neonBlue text-black hover:bg-white'}
                  `}
                >
                  {isLoading ? <i className="fas fa-spinner animate-spin"></i> : "ENVIAR"}
                </button>
              </form>
            </>
          )}
        </div>

      </div>
    </div>
  );
};

export default ContactView;