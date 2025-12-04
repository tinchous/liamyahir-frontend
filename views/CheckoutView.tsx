import React, { useState } from 'react';
import { CartItem } from '../types';
import DeliveryCalculator from '../components/DeliveryCalculator';
import MapSelector from '../components/MapSelector';

interface CheckoutViewProps {
  cart: CartItem[];
  onPlaceOrder: () => void;
  onClearCart: () => void;
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemoveFromCart: (id: number) => void;
  onContinueShopping: () => void;
}

type DeliveryMode = 'delivery' | 'pickup';
type TimingMode = 'asap' | 'tomorrow';

const TIME_SLOTS = [
  { label: '08:00 - 10:00', code: '0810' },
  { label: '10:00 - 12:00', code: '1012' },
  { label: '12:00 - 14:00', code: '1214' },
  { label: '14:00 - 16:00', code: '1416' },
  { label: '16:00 - 18:00', code: '1618' },
  { label: '18:00 - 20:00', code: '1820' },
  { label: '20:00 - 22:00', code: '2022' },
  { label: '22:00 - 23:30', code: '2223' },
];

const CheckoutView: React.FC<CheckoutViewProps> = ({ 
  cart, 
  onPlaceOrder, 
  onClearCart,
  onUpdateQuantity,
  onRemoveFromCart,
  onContinueShopping
}) => {
  // Order State
  const [deliveryCost, setDeliveryCost] = useState(0);
  const [calculatedDistance, setCalculatedDistance] = useState<number | null>(null);
  const [mapCoords, setMapCoords] = useState<{lat: number, lng: number} | null>(null);
  const [mapToast, setMapToast] = useState<string | null>(null);
  
  // Form State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [addressDetails, setAddressDetails] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Efectivo');
  const [notes, setNotes] = useState('');
  
  // Delivery Logic State
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('delivery');
  const [timingMode, setTimingMode] = useState<TimingMode>('asap');
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0].code);

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = subtotal + (deliveryMode === 'pickup' ? 0 : deliveryCost);

  const handleLocationSelect = (dist: number, lat: number, lng: number) => {
    setCalculatedDistance(dist);
    setMapCoords({ lat, lng });
    
    // Show Toast Confirmation
    setMapToast(`Distancia: ${dist.toFixed(2)} km`);
    setTimeout(() => setMapToast(null), 3000);

    // Auto-fill address with prompt
    const placeholderAddress = `(Ubicación GPS: ${lat.toFixed(4)}, ${lng.toFixed(4)}) - Por favor completa Calle y Número`;
    setAddressDetails(placeholderAddress);
  };

  // Helper to generate the specific Order ID
  const generateOrderId = () => {
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    
    let prefix = 'LMP'; // Default ASAP

    if (deliveryMode === 'pickup') {
      prefix = 'REL';
    } else if (timingMode === 'tomorrow') {
      prefix = `M${selectedSlot}`;
    }

    return `${prefix}-${Date.now()}-${random}`;
  };

  const handleWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName || !customerPhone || !customerEmail) {
      alert("Por favor completa los campos obligatorios.");
      return;
    }

    if (deliveryMode === 'delivery') {
      if (!calculatedDistance) {
        alert("Por favor selecciona tu ubicación exacta en el mapa.");
        return;
      }
      if (!addressDetails) {
        alert("Por favor ingresa el número de puerta y barrio.");
        return;
      }
    }

    const orderId = generateOrderId();
    const dateNow = new Date().toLocaleString('es-UY');
    
    let deliveryTimeText = '';
    if (deliveryMode === 'pickup') {
      deliveryTimeText = 'Retiro en el local';
    } else {
      if (timingMode === 'asap') {
        deliveryTimeText = 'Lo más pronto posible';
      } else {
        const slotLabel = TIME_SLOTS.find(s => s.code === selectedSlot)?.label;
        deliveryTimeText = `Mañana ${slotLabel}`;
      }
    }

    const productsList = cart.map(item => 
      `• ${item.quantity}x ${item.name.toUpperCase()} - $${item.price * item.quantity}`
    ).join('\n');

    let addressString = '';
    if (deliveryMode === 'pickup') {
      addressString = 'Retira en Local';
    } else {
      addressString = `${addressDetails} (Distancia calculada: ${calculatedDistance?.toFixed(2)}km)`;
    }

    const message = `*NUEVO PEDIDO - Autoservice Liam Yahir*

📦 *Orden:* ${orderId}
📅 *Fecha:* ${dateNow}

👤 *Cliente:*
• Nombre: ${customerName}
• Teléfono: ${customerPhone}
• Email: ${customerEmail}

📍 *Dirección de entrega:*
${addressString}

📝 *Notas:*
${notes || 'Sin notas'}

🛒 *Productos:*
${productsList}

💰 *Total:*
• Subtotal: $${subtotal}
• Delivery: $${deliveryMode === 'pickup' ? 0 : deliveryCost}
• *TOTAL: $${total}*

💳 *Método de pago:* ${paymentMethod}

⏰ *Horario de entrega:* ${deliveryTimeText}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/59892308828?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    onPlaceOrder();
  };

  const handleClearCart = () => {
    onClearCart();
  };

  if (cart.length === 0) {
    return (
      <div className="py-20 text-center animate-fade-in">
        <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 border border-gray-700 shadow-neon-blue">
          <i className="fas fa-shopping-basket text-4xl text-gray-500"></i>
        </div>
        <h2 className="text-3xl text-white font-bold mb-4 font-neon">Tu carrito está vacío</h2>
        <p className="text-gray-400 mb-8">Parece que no has elegido nada aún.</p>
        <button 
          onClick={onContinueShopping}
          className="px-8 py-3 bg-neonBlue text-black font-bold rounded-full hover:bg-white transition-all shadow-neon-blue"
        >
          Volver al Catálogo
        </button>
      </div>
    );
  }

  return (
    <div className="py-8 animate-fade-in max-w-7xl mx-auto">
      <h2 className="text-4xl font-neon text-white mb-8 border-b border-gray-800 pb-4">
        FINALIZAR <span className="text-neonPink">PEDIDO</span>
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* Column 1: Form & Delivery Logic */}
        <div className="space-y-6">
          <div className="bg-cardBg rounded-xl p-6 border border-gray-800 shadow-lg">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <i className="fas fa-user-edit text-neonBlue"></i> Datos del Pedido
            </h3>
            
            <form id="checkout-form" onSubmit={handleWhatsAppOrder} className="space-y-4">
              {/* Personal Info */}
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-1">Nombre Completo *</label>
                  <input 
                    type="text" 
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                    className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:border-neonBlue outline-none"
                    placeholder="Tu nombre"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Celular *</label>
                    <input 
                      type="tel" 
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      required
                      className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:border-neonBlue outline-none"
                      placeholder="099..."
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Email *</label>
                    <input 
                      type="email" 
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      required
                      className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:border-neonBlue outline-none"
                      placeholder="email@ejemplo.com"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Mode Selection */}
              <div className="pt-4 border-t border-gray-800">
                <label className="block text-gray-400 text-sm mb-2 font-bold">Tipo de Entrega</label>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <label className={`cursor-pointer border rounded-lg p-3 flex items-center justify-center gap-2 transition-all ${deliveryMode === 'delivery' ? 'border-neonBlue bg-neonBlue/10 text-white' : 'border-gray-700 text-gray-400 hover:bg-gray-800'}`}>
                    <input 
                      type="radio" 
                      name="deliveryMode" 
                      value="delivery" 
                      checked={deliveryMode === 'delivery'}
                      onChange={() => setDeliveryMode('delivery')}
                      className="hidden" 
                    />
                    <i className="fas fa-motorcycle"></i> Envío a Domicilio
                  </label>
                  <label className={`cursor-pointer border rounded-lg p-3 flex items-center justify-center gap-2 transition-all ${deliveryMode === 'pickup' ? 'border-neonGreen bg-neonGreen/10 text-white' : 'border-gray-700 text-gray-400 hover:bg-gray-800'}`}>
                    <input 
                      type="radio" 
                      name="deliveryMode" 
                      value="pickup" 
                      checked={deliveryMode === 'pickup'}
                      onChange={() => setDeliveryMode('pickup')}
                      className="hidden" 
                    />
                    <i className="fas fa-store"></i> Retiro en Local
                  </label>
                </div>

                {/* Conditional Delivery Logic */}
                {deliveryMode === 'delivery' && (
                  <div className="animate-fade-in space-y-4">
                    
                    <div className="mb-4 relative">
                      <label className="block text-gray-400 text-sm mb-1">Ubicación en el Mapa *</label>
                      <p className="text-xs text-gray-500 mb-2">Pincha en el mapa donde quieres recibir tu pedido.</p>
                      <MapSelector onLocationSelect={handleLocationSelect} />
                      
                      {/* Interactive Toast Message */}
                      {mapToast && (
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/80 border border-neonGreen text-neonGreen px-4 py-2 rounded-full font-bold shadow-lg animate-bounce z-30">
                          <i className="fas fa-check-circle mr-2"></i> {mapToast}
                        </div>
                      )}
                    </div>

                    <DeliveryCalculator 
                      cartTotal={subtotal} 
                      distanceKm={calculatedDistance}
                      onCostCalculated={setDeliveryCost} 
                    />

                    <div>
                      <label className="block text-gray-400 text-sm mb-1">Dirección Exacta (Calle, Número, Apto, Barrio) *</label>
                      <input 
                        type="text" 
                        value={addressDetails}
                        onChange={(e) => setAddressDetails(e.target.value)}
                        placeholder="Pincha en el mapa para autocompletar, luego agrega detalles..."
                        required
                        className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:border-neonBlue outline-none shadow-[0_0_10px_rgba(0,243,255,0.1)] transition-all"
                      />
                    </div>

                    <div className="pt-4 border-t border-gray-800">
                      <label className="block text-gray-400 text-sm mb-2 font-bold">¿Cuándo lo quieres?</label>
                      <div className="flex gap-4 mb-3">
                         <label className="flex items-center gap-2 cursor-pointer">
                            <input 
                              type="radio" 
                              name="timing" 
                              checked={timingMode === 'asap'}
                              onChange={() => setTimingMode('asap')}
                              className="accent-neonBlue"
                            />
                            <span className="text-white">Lo más pronto posible</span>
                         </label>
                         <label className="flex items-center gap-2 cursor-pointer">
                            <input 
                              type="radio" 
                              name="timing" 
                              checked={timingMode === 'tomorrow'}
                              onChange={() => setTimingMode('tomorrow')}
                              className="accent-neonBlue"
                            />
                            <span className="text-white">Mañana</span>
                         </label>
                      </div>

                      {timingMode === 'tomorrow' && (
                        <div className="mt-2 animate-fade-in">
                          <label className="block text-gray-400 text-xs mb-1">Selecciona horario:</label>
                          <select 
                            value={selectedSlot}
                            onChange={(e) => setSelectedSlot(e.target.value)}
                            className="w-full bg-black border border-gray-700 rounded-lg p-2 text-white outline-none focus:border-neonBlue"
                          >
                            {TIME_SLOTS.map(slot => (
                              <option key={slot.code} value={slot.code}>{slot.label}</option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>
                  </div>
                )}
                
                {deliveryMode === 'pickup' && (
                  <div className="bg-gray-900/50 p-4 rounded-lg border border-neonGreen/30 text-center animate-fade-in">
                     <p className="text-neonGreen font-bold"><i className="fas fa-check-circle"></i> Costo de envío: $0</p>
                     <p className="text-gray-400 text-sm mt-1">Te esperamos en Alejandro Fiol de Pereda 1251</p>
                  </div>
                )}
              </div>

              {/* Payment Method */}
              <div className="pt-4 border-t border-gray-800">
                <label className="block text-gray-400 text-sm mb-1 font-bold">Forma de Pago</label>
                <div className="grid grid-cols-2 gap-4">
                  <label className={`cursor-pointer border rounded-lg p-3 flex items-center justify-center gap-2 transition-all ${paymentMethod === 'Efectivo' ? 'border-neonGreen bg-neonGreen/10 text-white' : 'border-gray-700 text-gray-400 hover:bg-gray-800'}`}>
                    <input 
                      type="radio" 
                      name="payment" 
                      value="Efectivo" 
                      checked={paymentMethod === 'Efectivo'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="hidden" 
                    />
                    <i className="fas fa-money-bill-wave"></i> Efectivo
                  </label>
                  <label className={`cursor-pointer border rounded-lg p-3 flex items-center justify-center gap-2 transition-all ${paymentMethod === 'Tarjeta' ? 'border-neonPurple bg-neonPurple/10 text-white' : 'border-gray-700 text-gray-400 hover:bg-gray-800'}`}>
                    <input 
                      type="radio" 
                      name="payment" 
                      value="Tarjeta" 
                      checked={paymentMethod === 'Tarjeta'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="hidden" 
                    />
                    <i className="fas fa-credit-card"></i> Débito (POS)
                  </label>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-gray-400 text-sm mb-1">Notas (Opcional)</label>
                <textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:border-neonBlue outline-none h-20 resize-none"
                  placeholder="Ej: Timbre no funciona, dejar en portería..."
                ></textarea>
              </div>
            </form>
          </div>
        </div>

        {/* Column 2: Order Detail */}
        <div className="space-y-6">
          <div className="bg-cardBg rounded-xl p-6 border border-gray-800 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-neonPink/10 blur-xl rounded-full pointer-events-none"></div>
            
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <i className="fas fa-shopping-cart text-neonPink"></i> Detalle del Pedido
            </h3>
            
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-hide mb-6">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4 items-center bg-black/40 p-3 rounded-lg border border-gray-800">
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded-md object-cover flex-shrink-0" />
                  
                  <div className="flex-grow">
                    <h4 className="text-white font-medium text-sm md:text-base">{item.name}</h4>
                    <p className="text-neonBlue font-bold">${item.price}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center bg-gray-900 rounded-lg border border-gray-700">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                      >
                        <i className="fas fa-minus text-xs"></i>
                      </button>
                      <span className="w-8 text-center font-bold text-white">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                      >
                        <i className="fas fa-plus text-xs"></i>
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => onRemoveFromCart(item.id)}
                      className="w-8 h-8 flex items-center justify-center bg-red-900/20 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all border border-red-900/50"
                    >
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-gray-700 pt-4 space-y-2">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-neonGreen">
                <span>Envío LiamYA</span>
                <span>{deliveryMode === 'pickup' ? "GRATIS" : (deliveryCost === 0 && calculatedDistance !== null ? "GRATIS" : `$${deliveryCost}`)}</span>
              </div>
              <div className="flex justify-between text-white text-3xl font-bold pt-2 border-t border-gray-800 mt-2">
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <button 
              type="submit" 
              form="checkout-form"
              className="w-full py-4 bg-green-600 text-white font-bold text-xl rounded-xl shadow-[0_0_15px_rgba(0,255,0,0.5)] hover:bg-green-500 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              <i className="fab fa-whatsapp text-2xl"></i> CONFIRMAR PEDIDO
            </button>
            
            <button 
              onClick={onContinueShopping}
              type="button"
              className="w-full py-3 bg-yellow-500 text-black font-bold text-lg rounded-xl shadow-lg hover:bg-yellow-400 transition-all flex items-center justify-center gap-2"
            >
              <i className="fas fa-arrow-left"></i> SEGUIR COMPRANDO
            </button>

            <button 
              onClick={handleClearCart}
              type="button"
              className="w-full py-3 bg-red-600 text-white font-bold text-lg rounded-xl shadow-lg hover:bg-red-500 transition-all flex items-center justify-center gap-2"
            >
              <i className="fas fa-trash"></i> VACIAR CARRITO
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CheckoutView;