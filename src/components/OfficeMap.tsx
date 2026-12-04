import { useCallback, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { MapPin, ExternalLink } from 'lucide-react';

interface OfficeMapProps {
  lat: number;
  lng: number;
  zoom: number;
  label: string;
  address: string;
}

function OfficeMarkerWithInfo({ lat, lng, label, address }: { lat: number; lng: number; label: string; address: string }) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleClose = useCallback(() => setInfoOpen(false), []);

  return (
    <>
      <AdvancedMarker ref={markerRef} position={{ lat, lng }} title={label} onClick={() => setInfoOpen(true)}>
        <Pin background="#0B1D3A" borderColor="#C59B27" glyphColor="#C59B27" scale={1.15} />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={handleClose} maxWidth={260}>
          <div className="p-1 text-slate-900">
            <p className="text-sm font-semibold text-[#0B1D3A]">{label}</p>
            <p className="text-xs text-slate-600 mt-1">{address}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function OfficeMap({ lat, lng, zoom, label, address }: OfficeMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const safeLat = Number.isFinite(lat) ? lat : -13.9722;
  const safeLng = Number.isFinite(lng) ? lng : 33.7655;
  const safeZoom = Number.isFinite(zoom) ? zoom : 15;

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${safeLat},${safeLng}`;

  if (!apiKey) {
    return (
      <div className="h-[380px] w-full rounded-xl border border-slate-200 bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="w-8 h-8 text-[#0B1D3A] mb-3" aria-hidden="true" />
        <p className="text-base font-semibold text-[#0B1D3A]">{label}</p>
        <p className="text-sm text-slate-600 mt-1 max-w-md">{address}</p>
        <p className="text-xs font-mono text-slate-500 mt-2 tabular-nums">
          Coordinates: {safeLat.toFixed(4)}, {safeLng.toFixed(4)}
        </p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-[#0B1D3A] text-white text-xs font-medium rounded-lg hover:bg-[#132C54] transition-colors"
        >
          Open in Google Maps
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="h-[400px] w-full rounded-xl overflow-hidden border border-slate-200">
        <APIProvider apiKey={apiKey} libraries={['marker']} language="en" region="MW">
          <GoogleMap
            mapId="DEMO_MAP_ID"
            defaultCenter={{ lat: safeLat, lng: safeLng }}
            center={{ lat: safeLat, lng: safeLng }}
            defaultZoom={safeZoom}
            zoom={safeZoom}
            gestureHandling="cooperative"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            style={{ width: '100%', height: '100%' }}
          >
            <OfficeMarkerWithInfo lat={safeLat} lng={safeLng} label={label} address={address} />
          </GoogleMap>
        </APIProvider>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
        <span className="font-mono tabular-nums">
          Location pin: {safeLat.toFixed(4)}, {safeLng.toFixed(4)}
        </span>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-[#0B1D3A] hover:text-[#A98218] transition-colors"
        >
          Open in Google Maps
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
