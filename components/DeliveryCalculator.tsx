import React, { useEffect, useState } from 'react';

interface DeliveryCalculatorProps {
  cartTotal: number;
  distanceKm: number | null;
  onCostCalculated: (cost: number) => void;
}

const DeliveryCalculator: React.FC<DeliveryCalculatorProps> = ({ 
  cartTotal, 
  distanceKm,
  onCostCalculated
}) => {
  const [cost, setCost] = useState(0);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (distanceKm === null) {
      setCost(0);
      onCostCalculated(0);
      setMessage("Selecciona tu ubicación en el mapa");
      return;
    }

    let calculatedCost = 0;
    let freeThreshold = 0;
    
    // Logic based on provided rules
    // dist 0 - 1 km hasta $ 1499 costo $ 50 más $ 1500 GRATIS
    // dist 1 km - 2km hasta $ 1499 costo $ 60 más $ 1500 GRATIS
    // dist 2km - 3km hasta $ 1699 costo $ 70 más $ 1700 GRATIS
    
    if (distanceKm <= 1.0) {
      freeThreshold = 1500; // corrected logic: 1499 pays, 1500 free
      calculatedCost = 50;
    } else if (distanceKm <= 2.0) {
      freeThreshold = 1500;
      calculatedCost = 60;
    } else if (distanceKm <= 3.0) {
      freeThreshold = 1700;
      calculatedCost = 70;
    } else {
      // Logic for further distances (> 3km)
      // Base cost increases by $20 per km
      const extraKm = Math.ceil(distanceKm - 3);
      calculatedCost = 70 + (extraKm * 20);
      freeThreshold = 2000 + (extraKm * 500); // Higher threshold for further distances
    }

    // Apply Free Shipping Rule
    if (cartTotal >= freeThreshold) {
      calculatedCost = 0;
      setMessage("¡Envío GRATIS!");
    } else {
      setMessage(`Faltan $${(freeThreshold - cartTotal).toFixed(0)} para envío gratis.`);
    }

    setCost(calculatedCost);
    onCostCalculated(calculatedCost);

  }, [distanceKm, cartTotal, onCostCalculated]);

  return (
    <div className="bg-gray-900 border border-neonBlue rounded-xl p-4 shadow-neon-blue w-full">
      <h3 className="text-lg font-neon text-white mb-2 flex items-center gap-2">
        <i className="fas fa-calculator text-neonBlue"></i> Calculadora LiamYA
      </h3>
      
      <div className="flex justify-between items-center bg-black/50 p-3 rounded-lg border border-gray-800">
        <div>
          <p className="text-gray-400 text-xs">Distancia: {distanceKm !== null ? `${distanceKm.toFixed(2)} km` : '--'}</p>
          <p className="text-xs text-neonGreen font-bold mt-1">{message}</p>
        </div>
        <div className="text-right">
          <p className="text-gray-500 text-xs">Costo de Envío</p>
          <p className="text-2xl font-bold text-white">${cost}</p>
        </div>
      </div>
    </div>
  );
};

export default DeliveryCalculator;
