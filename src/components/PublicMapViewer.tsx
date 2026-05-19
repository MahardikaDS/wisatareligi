"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default icon issue with Leaflet in React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface PublicMapViewerProps {
  facilities: any[];
  activeFacilityId: string | null;
  onMarkerClick: (id: string) => void;
}

function MapUpdater({ lat, lng }: { lat: number, lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], 17, { animate: true, duration: 1.5 });
  }, [lat, lng, map]);
  return null;
}

export default function PublicMapViewer({ facilities, activeFacilityId, onMarkerClick }: PublicMapViewerProps) {
  // Center on Makam Syaichona Kholil by default
  const defaultCenter = [-7.046537, 112.741000];

  const activeFacility = facilities.find(f => f.id === activeFacilityId);

  return (
    <div className="w-full h-full relative z-0">
      <MapContainer 
        center={activeFacility ? [activeFacility.latitude, activeFacility.longitude] : (defaultCenter as [number, number])} 
        zoom={16} 
        scrollWheelZoom={true} 
        style={{ width: "100%", height: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {activeFacility && <MapUpdater lat={activeFacility.latitude} lng={activeFacility.longitude} />}

        {/* Tampilkan semua marker sesuai kategori (data fasilitas yang di-filter) */}
        {facilities.map((f) => (
          <Marker 
            key={f.id} 
            position={[f.latitude, f.longitude]}
            eventHandlers={{
              click: () => onMarkerClick(f.id),
            }}
          >
            <Popup>
              <strong>{f.nama}</strong><br />
              <span className="text-xs text-muted-foreground">{f.kategori}</span>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
