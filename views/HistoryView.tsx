import React from 'react';

const HistoryView: React.FC = () => {
  return (
    <div className="py-12 animate-fade-in max-w-4xl mx-auto text-center">
      <h2 className="text-5xl font-neon text-white mb-8">Nuestra <span className="text-neonPurple">Historia</span></h2>
      
      <div className="glass-panel p-8 rounded-3xl border border-gray-800 shadow-neon-pink mb-12">
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          Fundado con la visión de modernizar el concepto de autoservice de barrio, <span className="text-white font-bold">Liam Yahir</span> nació como un pequeño emprendimiento familiar. 
          Hoy, nos enorgullece ser un referente en la zona, combinando la calidez de la atención personalizada con la tecnología del futuro.
        </p>
        <p className="text-lg text-gray-300 leading-relaxed">
          Nuestros pilares son la calidad fresca, los precios justos y un servicio de delivery propio "LiamYA" que garantiza que tus productos lleguen perfectos a tu hogar. 
          No somos solo un supermercado, somos parte de tu día a día.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-cardBg p-6 rounded-xl border-t-4 border-neonBlue">
          <i className="fas fa-users text-4xl text-neonBlue mb-4"></i>
          <h3 className="text-xl font-bold text-white mb-2">Comunidad</h3>
          <p className="text-gray-500">Apoyamos a productores locales.</p>
        </div>
        <div className="bg-cardBg p-6 rounded-xl border-t-4 border-neonPink">
          <i className="fas fa-heart text-4xl text-neonPink mb-4"></i>
          <h3 className="text-xl font-bold text-white mb-2">Pasión</h3>
          <p className="text-gray-500">Amamos lo que hacemos.</p>
        </div>
        <div className="bg-cardBg p-6 rounded-xl border-t-4 border-neonGreen">
          <i className="fas fa-leaf text-4xl text-neonGreen mb-4"></i>
          <h3 className="text-xl font-bold text-white mb-2">Frescura</h3>
          <p className="text-gray-500">Selección diaria de productos.</p>
        </div>
      </div>
    </div>
  );
};

export default HistoryView;