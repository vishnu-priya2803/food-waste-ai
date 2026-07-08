import React, { useEffect, useState } from "react";
import axios from "axios";
import "./FoodMap.css";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

function FoodMap() {

  const [foods, setFoods] = useState([]);

  useEffect(() => {

    getFoods();

  }, []);

  const getFoods = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/food"
      );

      setFoods(res.data.foods);

    }

    catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="map-container">

      <h2>Food Donation Map</h2>

      <MapContainer

        center={[17.3850, 78.4867]}

        zoom={11}

        scrollWheelZoom={true}

      >

        <TileLayer

          attribution="© OpenStreetMap"

          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

        />

        {

          foods.map((food) => (

            <Marker

              key={food._id}

              position={[

                food.latitude || 17.3850,

                food.longitude || 78.4867

              ]}

            >

              <Popup>

                <h3>{food.foodName}</h3>

                <p>

                  <b>Quantity:</b>

                  {" "}

                  {food.quantity}

                </p>

                <p>

                  <b>Food Type:</b>

                  {" "}

                  {food.foodType}

                </p>

                <p>

                  <b>Location:</b>

                  {" "}

                  {food.location}

                </p>

                <p>

                  <b>Donor:</b>

                  {" "}

                  {food.donorName}

                </p>

                <p>

                  <b>Status:</b>

                  {" "}

                  {food.status}

                </p>

                <p>

                  <b>Expiry:</b>

                  {" "}

                  {food.expiry}

                </p>

              </Popup>

            </Marker>

          ))

        }

      </MapContainer>

    </div>

  );

}

export default FoodMap;