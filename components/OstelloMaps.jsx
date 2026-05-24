import React, { useState } from "react";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import { FaMapMarkerAlt } from "react-icons/fa";

const containerStyle = {
  width: "100%",
  height: "400px",
};

const OstelloMap = ({ positions }) => {
  console.log(positions);
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: `AIzaSyCYjQseoBgnu7Le5t9vRp-bZ1oBq7x39vM`,
  });

  console.log(positions, "positions");
  const [selectedMarker, setSelectedMarker] = useState(null);

  const [map, setMap] = useState(null);

  const onLoad = React.useCallback(function callback(map) {
    setMap(map);
  }, []);

  const onUnmount = React.useCallback(function callback(map) {
    setMap(null);
  }, []);

  const handleMarkerClick = (markerId) => {
    const marker = positions.find((position) => position.id === markerId);
    if (marker) {
      setSelectedMarker(marker);
      map.panTo({ lat: marker.lat, lng: marker.lng });
    }
  };

  return isLoaded ? (
    <div className="my-5">
      <GoogleMap
        mapContainerStyle={containerStyle}
        zoom={15}
        onLoad={onLoad}
        onUnmount={onUnmount}
        center={positions?.length ? positions[0] : ""} // Center the map initially to the first marker
      >
        {/* Render a Marker for each position */}
        {positions.map((position) => (
          <Marker
            key={position.id}
            position={position}
            title={position.text}
            icon={{
              url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
            }}
            onClick={() => handleMarkerClick(position.id)}
          />
        ))}
      </GoogleMap>
    </div>
  ) : (
    <></>
  );
};

export default OstelloMap;
