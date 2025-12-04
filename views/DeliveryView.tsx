import React, { useState } from 'react';
import DeliveryCalculator from '../components/DeliveryCalculator';
import MapSelector from '../components/MapSelector';

const DeliveryView: React.FC = () => {
  const [calculatedDistance, setCalculatedDistance] = useState<number | null>(null);

  const handleLocationSelect = (dist: number, lat: number, lng: number) => {
    setCalculatedDistance(dist);
  };

  return (
    <div className="py-12 animate-fade-in">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-neon text-white mb-4">DELIVERY <span className="text-neonBlue">LiamYA</span></h2>
        <p className="text-xl text-gray-300">Más rápido que un rayo.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        
        {/* Info Column */}
        <div>
          <h3 className="text-3xl text-neonPink font-bold mb-6">¿Cómo funciona?</h3>
          <ul className="space-y-6">
            <li className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-neonBlue text-xl flex-shrink-0 border border-neonBlue">1</div>
              <div>
                <h4 className="text-white font-bold text-lg">Haz tu pedido</h4>
                <p className="text-gray-400">Selecciona tus productos favoritos desde nuestra web.</p>
              </div>
            </li>
            <li className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-neonBlue text-xl flex-shrink-0 border border-neonBlue">2</div>
              <div>
                <h4 className="text-white font-bold text-lg">Calculamos el envío</h4>
                <p className="text-gray-400">Usamos tu ubicación para darte el mejor precio.</p>
              </div>
            </li>
            <li className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-neonBlue text-xl flex-shrink-0 border border-neonBlue">3</div>
              <div>
                <h4 className="text-white font-bold text-lg">¡Recibe y Disfruta!</h4>
                <p className="text-gray-400">En minutos estaremos tocando tu puerta.</p>
              </div>
            </li>
          </ul>

          <div className="mt-8 p-6 bg-gray-900/80 rounded-xl border border-neonGreen/30">
            <h4 className="text-neonGreen font-bold mb-4 uppercase tracking-wider">Tabla de Tarifas</h4>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex justify-between border-b border-gray-700 pb-2">
                <span>0 - 1 km (Compra &lt; $1499)</span>
                <span className="font-bold text-white">$50</span>
              </div>
              <div className="flex justify-between border-b border-gray-700 pb-2">
                <span>1 - 2 km (Compra &lt; $1499)</span>
                <span className="font-bold text-white">$60</span>
              </div>
              <div className="flex justify-between border-b border-gray-700 pb-2">
                <span>2 - 3 km (Compra &lt; $1699)</span>
                <span className="font-bold text-white">$70</span>
              </div>
              <div className="flex justify-between text-neonBlue font-bold pt-2">
                <span>¡Supera los montos mínimos!</span>
                <span>ENVÍO GRATIS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Calculator Column */}
        <div className="space-y-6">
          <div className="bg-cardBg p-6 rounded-xl border border-gray-700 shadow-lg">
             <h3 className="text-xl font-bold text-white mb-4"><i className="fas fa-map-marked-alt text-neonBlue"></i> Prueba la Calculadora</h3>
             <p className="text-gray-400 text-sm mb-4">Selecciona un punto en el mapa para simular el costo de envío.</p>
             
             <div className="mb-4">
               <MapSelector onLocationSelect={handleLocationSelect} />
             </div>

             <DeliveryCalculator 
              cartTotal={0} 
              distanceKm={calculatedDistance} 
              onCostCalculated={() => {}} 
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default DeliveryView;