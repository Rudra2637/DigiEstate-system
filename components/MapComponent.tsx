
import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Property, LatLng } from '../types';

// To prevent weird icon issues with React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});


interface MapComponentProps {
  properties: Property[];
  onPropertySelect: (property: Property) => void;
  isDrawing?: boolean;
  drawingPoints?: LatLng[];
  onMapClick?: (point: LatLng) => void;
  flyToCoords?: LatLng;
  userLocation?: LatLng | null;
}

const MapComponent: React.FC<MapComponentProps> = ({
  properties,
  onPropertySelect,
  isDrawing = false,
  drawingPoints = [],
  onMapClick,
  flyToCoords,
  userLocation,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const propertyLayerRef = useRef<L.LayerGroup>(new L.LayerGroup());
  const drawingLayerRef = useRef<L.LayerGroup>(new L.LayerGroup());
  const userLocationLayerRef = useRef<L.LayerGroup>(new L.LayerGroup());

  // Initialize map
  useEffect(() => {
    if (mapInstanceRef.current || !mapContainerRef.current) return;

    const map = L.map(mapContainerRef.current, {
        center: [18.4633, 73.8169], // Narhe, Pune
        zoom: 15,
    });
    
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
        maxZoom: 18
    }).addTo(map);

    mapInstanceRef.current = map;
    propertyLayerRef.current.addTo(map);
    drawingLayerRef.current.addTo(map);
    userLocationLayerRef.current.addTo(map);
  }, []);

  // Update properties on map
  useEffect(() => {
    const layerGroup = propertyLayerRef.current;
    layerGroup.clearLayers();

    properties.forEach(property => {
      if (property.area.length > 2) {
        const polygonStyle = {
          color: property.isForSale ? '#10b981' : '#0ea5e9', // emerald-500 for sale, sky-500 otherwise
          weight: 3,
          fillColor: property.isForSale ? '#10b981' : '#0ea5e9',
          fillOpacity: 0.4
        };
        const hoverStyle = {
          fillOpacity: 0.6,
          color: property.isForSale ? '#059669' : '#0284c7' // darker shades for hover
        };

        const polygon = L.polygon(property.area, polygonStyle).on('click', () => {
          onPropertySelect(property);
        }).on('mouseover', function (e) {
            this.setStyle(hoverStyle);
        }).on('mouseout', function (e) {
            this.setStyle(polygonStyle);
        });

        const forSaleTag = property.isForSale ? `<br><span class="for-sale-tag">FOR SALE</span>` : '';
        polygon.bindTooltip(`<b>${property.surveyNumber}</b>${property.ownerName}${forSaleTag}`, {
            permanent: true,
            direction: 'center',
            className: 'property-tooltip',
            offset: [0, 0],
        });
        
        layerGroup.addLayer(polygon);
      }
    });
  }, [properties, onPropertySelect]);
  
  // Handle drawing mode
   useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    
    const handleMapClick = (e: L.LeafletMouseEvent) => {
        if(onMapClick) {
            onMapClick({ lat: e.latlng.lat, lng: e.latlng.lng });
        }
    };

    if (isDrawing) {
        map.on('click', handleMapClick);
        map.getContainer().style.cursor = 'crosshair';
    }

    return () => {
        map.off('click', handleMapClick);
        if(map.getContainer()){
             map.getContainer().style.cursor = '';
        }
    };
  }, [isDrawing, onMapClick]);
  
  // Update drawing layer
  useEffect(() => {
    const layerGroup = drawingLayerRef.current;
    layerGroup.clearLayers();

    if (isDrawing && drawingPoints.length > 0) {
        drawingPoints.forEach(point => {
            const circle = L.circle(point, {
                color: '#f59e0b', // amber-500
                fillColor: '#f59e0b',
                fillOpacity: 1,
                radius: 3, // radius in meters
            });
            layerGroup.addLayer(circle);
        });

        if (drawingPoints.length > 1) {
            const polyline = L.polyline(drawingPoints, {
                color: '#f59e0b',
                dashArray: '5, 5',
            });
            layerGroup.addLayer(polyline);
        }
    }
  }, [isDrawing, drawingPoints]);

  // Fly to specific coordinates
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (map && flyToCoords) {
      map.flyTo(flyToCoords, 16, { animate: true, duration: 1.5 });
    }
  }, [flyToCoords]);

  // Show user location marker
  useEffect(() => {
    const layerGroup = userLocationLayerRef.current;
    layerGroup.clearLayers();

    if (userLocation) {
      const userMarker = L.marker(userLocation, {
        icon: L.divIcon({
          className: 'user-location-icon', // Empty class, styling is done in the HTML
          html: `
            <div class="relative flex justify-center items-center">
              <div class="absolute w-6 h-6 bg-sky-500 rounded-full animate-ping opacity-75"></div>
              <div class="relative w-4 h-4 bg-sky-400 rounded-full border-2 border-white shadow-md"></div>
            </div>
          `,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        }),
      });
      layerGroup.addLayer(userMarker);
    }
  }, [userLocation]);


  return (
    <div className="w-full h-full bg-slate-800 rounded-lg shadow-2xl overflow-hidden relative border-4 border-slate-700">
       <div ref={mapContainerRef} className="w-full h-full" />
        {isDrawing && (
            <div className="absolute top-4 left-4 bg-slate-900/70 text-white p-3 rounded-lg text-sm shadow-lg z-[1000]">
            <p>Click on the map to define the corners of your property.</p>
            </div>
        )}
    </div>
  );
};

export default MapComponent;