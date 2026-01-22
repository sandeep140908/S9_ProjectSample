import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../components/styles.css";

const Temperature = () => {

    const [city, setCity] = useState("");
    const [temp, setTemp] = useState(null);
    const [error, setError] = useState("");

    const getTemperature = () => {

        if (!city) {
            setError("Please enter a city name");
            return;
        }

        setError("");

        // Step 1: City → Lat/Lon
        axios.get(
            "https://geocoding-api.open-meteo.com/v1/search",
            { params: { name: city, count: 1 } }
        )
        .then(res => {

            if (!res.data.results) {
                throw new Error("City not found");
            }

            const { latitude, longitude } = res.data.results[0];

            // Step 2: Weather API call
            return axios.get(
                "https://api.open-meteo.com/v1/forecast",
                {
                    params: {
                        latitude,
                        longitude,
                        current_weather: true
                    }
                }
            );
        })
        .then(res => {
            setTemp(res.data.current_weather.temperature);
        })
        .catch(err => {
            setError("Unable to fetch temperature. Check city name.");
            setTemp(null);
            console.error(err);
        });
    };

    return (
        <div>
            <div className="head">
                <Link to="/">Main Page</Link>
                <Link to="/temperature">Weather Page</Link>
                <br />
                <h3>Welcome to API access via Axios - Weather Page!</h3>
            </div>

            <input
                type="text"
                placeholder="Enter City Name"
                value={city}
                style={{ height: "30px" }}
                onChange={(e) => setCity(e.target.value)}
            />

            <button onClick={getTemperature}>Get Temperature</button>

            <br />

            {error && <p style={{ color: "red" }}>{error}</p>}

            {temp !== null && (
                <h1>Temperature in {city} is {temp} °C</h1>
            )}

        </div>
    );
};

export default Temperature;
