import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const ClinicMap = ({
  latitude, longitude, doctorName, clinicAddress,
}) => {
  const containerRef = useRef(null);
  const mapRef = useRef(null);

  const lat = Number.isFinite(Number(latitude)) ? Number(latitude) : 33.589886;
  const lng = Number.isFinite(Number(longitude)) ? Number(longitude) : -7.603869;

  useEffect(() => {
    if (!containerRef.current || typeof window === 'undefined') return undefined;

    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    try {
      const map = L.map(containerRef.current, {
        center: [lat, lng],
        zoom: 14,
        scrollWheelZoom: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);

      const pinIcon = L.divIcon({
        className: 'custom-clinic-pin',
        html: '<div style="width:20px;height:20px;border-radius:9999px;background:#0D9488;border:3px solid #FFFFFF;box-shadow:0 2px 8px rgba(13,148,136,0.6);"></div>',
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });

      L.marker([lat, lng], { icon: pinIcon })
        .addTo(map)
        .bindPopup(`<strong>${doctorName}</strong><br/>${clinicAddress || ''}`)
        .openPopup();

      mapRef.current = map;
    } catch (e) {
      // Safe guard for headless test environments
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [lat, lng, doctorName, clinicAddress]);

  return (
    <div
      ref={containerRef}
      aria-label={`Clinic map for ${doctorName}`}
      className="w-full h-64 rounded-2xl overflow-hidden border border-mist dark:border-nightshift-border"
    />
  );
};

ClinicMap.propTypes = {
  latitude: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  longitude: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  doctorName: PropTypes.string.isRequired,
  clinicAddress: PropTypes.string,
};

ClinicMap.defaultProps = {
  latitude: 33.589886,
  longitude: -7.603869,
  clinicAddress: '',
};

export default ClinicMap;
