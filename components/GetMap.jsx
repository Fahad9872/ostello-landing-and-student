import React, { useState, useEffect } from "react";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import { MdOutlineMyLocation } from "react-icons/md";
import axios from "axios";

const containerStyle = {
  width: "100%",
  height: "200px",
};

const GetMap = ({ mapLink }) => {
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: `AIzaSyCYjQseoBgnu7Le5t9vRp-bZ1oBq7x39vM`,
  });

  const [map, setMap] = useState(null);
  const [position, setPosition] = useState(null);
  const [currentLocationLink, setCurrentLocationLink] = useState("");
  const [locationDetails, setLocationDetails] = useState({
    city: "",
    pincode: "",
    latitude: "",
    longitude: "",
    address: "",
    landmark: "",
  });

  useEffect(() => {
    if (mapLink) {
      const coordinates = extractCoordinates(mapLink);
      setPosition(coordinates);
      if (coordinates) {
        fetchLocationDetails(coordinates.lat, coordinates.lng);
      }
    }
  }, [mapLink]);

  const extractCoordinates = (url) => {
    const regex = /@([-.\d]+),([-.\d]+)/;
    const match = url.match(regex);

    if (match) {
      const latitude = parseFloat(match[1]);
      const longitude = parseFloat(match[2]);
      return { lat: latitude, lng: longitude };
    }

    // Return null if coordinates are not found
    console.warn("Coordinates not found in the URL.");
    return null;
  };

  // Function to fetch location details using Google Geocoding API
  const fetchLocationDetails = async (latitude, longitude) => {
    const apiUrl = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=YOUR_GOOGLE_MAPS_API_KEY`; // Replace with your API key

    try {
      const response = await axios.get(apiUrl);
      if (response.data.results.length > 0) {
        const result = response.data.results[0];
        const addressComponents = result.address_components;
        let city = "";
        let pincode = "";
        let address = result.formatted_address;
        let landmark = "";

        // Extract city, pincode, and landmark from address components
        addressComponents.forEach((component) => {
          if (component.types.includes("locality")) {
            city = component.long_name;
          }
          if (component.types.includes("postal_code")) {
            pincode = component.long_name;
          }
          if (
            component.types.includes("point_of_interest") ||
            component.types.includes("establishment")
          ) {
            landmark = component.long_name;
          }
        });

        setLocationDetails({
          city,
          pincode,
          latitude,
          longitude,
          address,
          landmark,
        });
      }
    } catch (error) {
      console.error("Error fetching location details:", error);
    }
  };

  const onLoad = React.useCallback(function callback(map) {
    setMap(map);
  }, []);

  const onUnmount = React.useCallback(function callback(map) {
    setMap(null);
  }, []);

  const handleMarkerClick = () => {
    if (position) {
      const googleMapsUrl = `https://www.google.com/maps?q=${position.lat},${position.lng}`;
      window.open(googleMapsUrl, "_blank");
    }
  };

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const currentLocation = {
            lat: latitude,
            lng: longitude,
          };
          setPosition(currentLocation);
          setCurrentLocationLink(
            `https://www.google.com/maps?q=${latitude},${longitude}`
          );
          fetchLocationDetails(latitude, longitude);
          map.panTo(currentLocation);
        },
        (error) => {
          console.error("Error getting current location:", error);
        }
      );
    } else {
      console.error("Geolocation is not supported by this browser.");
    }
  };

  return isLoaded && position ? (
    <div className="my-5">
      <div className="relative">
        <GoogleMap
          mapContainerStyle={containerStyle}
          zoom={15}
          onLoad={onLoad}
          onUnmount={onUnmount}
          center={position} // Center the map to the extracted position
        >
          {/* Render a Marker for the position */}
          <Marker
            position={position}
            icon={{
              url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
            }}
            onClick={handleMarkerClick}
          />
        </GoogleMap>
        <div className=" absolute transform left-1/2 -translate-x-1/2 bottom-5">
          <button
            onClick={handleUseCurrentLocation}
            className="bg-white border-2 border-[#7D23E0] flex items-center gap-1 text-[#7D23E0] px-3 py-2 rounded-[10px] shadow-md  transition duration-300"
          >
            <MdOutlineMyLocation />
            Use current location
          </button>
        </div>
      </div>

      {currentLocationLink && (
        <a
          href={currentLocationLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 text-blue-500 underline"
        >
          View current location on Google Maps
        </a>
      )}

      {locationDetails.address && (
        <div className="mt-3">
          <p>
            <strong>Address:</strong> {locationDetails.address}
          </p>
          <p>
            <strong>City:</strong> {locationDetails.city}
          </p>
          <p>
            <strong>Pincode:</strong> {locationDetails.pincode}
          </p>
          <p>
            <strong>Latitude:</strong> {locationDetails.latitude}
          </p>
          <p>
            <strong>Longitude:</strong> {locationDetails.longitude}
          </p>
          <p>
            <strong>Landmark:</strong> {locationDetails.landmark}
          </p>
        </div>
      )}
    </div>
  ) : (
    <></>
  );
};

export default GetMap;
