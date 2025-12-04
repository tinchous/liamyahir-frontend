import React, { useEffect, useRef, useState } from 'react';

// Coordinates for Alejandro Fiol de Pereda 1251, Montevideo
const STORE_COORDS: [number, number] = [-34.87528056746181, -56.1920916693809];

interface MapSelectorProps {
  onLocationSelect: (distanceKm: number, lat: number, lng: number) => void;
}

const MapSelector: React.FC<MapSelectorProps> = ({ onLocationSelect }) => {
  const mapRef = useRef<any>(null);
  const userMarkerRef = useRef<any>(null);
  const [mapReady, setMapReady] = useState(false);
  
  // Use a ref for the callback to avoid re-initializing the map when the prop changes
  const onLocationSelectRef = useRef(onLocationSelect);
  
  useEffect(() => {
    onLocationSelectRef.current = onLocationSelect;
  }, [onLocationSelect]);

  useEffect(() => {
    let timeoutId: any;

    const initMap = () => {
      // Cast window to any to access Leaflet global variable L
      const L = (window as any).L;
      
      if (typeof L === 'undefined' || mapRef.current) return;
      
      const container = document.getElementById('map-container');
      if (!container) return;

      // Fix for "Map container is already initialized"
      // Check if Leaflet has already attached an ID to this container
      // @ts-ignore
      if (container._leaflet_id) {
         // Reset the ID to allow re-initialization if cleanup failed
         // @ts-ignore
         container._leaflet_id = null;
      }

      const map = L.map('map-container').setView(STORE_COORDS, 14);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      // Custom Icons
      const storeIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });

      const userIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });

      // Add Store Marker
      L.marker(STORE_COORDS, { icon: storeIcon })
        .addTo(map)
        .bindPopup("<b>Autoservice Liam Yahir</b><br>Alejandro Fiol de Pereda 1251")
        .openPopup();

      // Click Event
      map.on('click', (e: any) => {
        const { lat, lng } = e.latlng;

        // Remove existing user marker
        if (userMarkerRef.current) {
          map.removeLayer(userMarkerRef.current);
        }

        // Add new marker
        userMarkerRef.current = L.marker([lat, lng], { icon: userIcon })
          .addTo(map)
          .bindPopup("<b>Tu ubicación de entrega</b>")
          .openPopup();

        // Calculate distance (Haversine Formula)
        const dist = calculateDistance(STORE_COORDS[0], STORE_COORDS[1], lat, lng);
        
        // Call the ref's current function to avoid stale closure or dependency issues
        onLocationSelectRef.current(dist, lat, lng);
      });

      mapRef.current = map;
      setMapReady(true);
    };

    // Small delay to ensure container is rendered and ready
    timeoutId = setTimeout(initMap, 100);

    return () => {
      clearTimeout(timeoutId);
      if (mapRef.current) {
        mapRef.current.off();
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []); // Empty dependency array to run only once on mount

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return d;
  };

  const deg2rad = (deg: number) => {
    return deg * (Math.PI / 180);
  };

  return (
    <div className="w-full h-[400px] rounded-xl overflow-hidden border border-neonBlue shadow-neon-blue relative bg-gray-900">
       <div id="map-container" className="w-full h-full z-10"></div>
       {!mapReady && (
         <div className="absolute inset-0 flex items-center justify-center bg-gray-900 z-20 text-white">
           <i className="fas fa-spinner animate-spin mr-2"></i> Cargando Mapa...
         </div>
       )}
    </div>
  );
};

export default MapSelector;