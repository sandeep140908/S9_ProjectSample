import React, { useState } from "react";
import axios from "axios";

const WaterResources = () => {
    const [city, setCity] = useState("");
    const [resources, setResources] = useState([]);
    const [error, setError] = useState("");

    const fetchWaterResources = async () => {
        if (!city) {
            setError("Please enter a city name");
            return;
        }

        setError("");
        setResources([]);

        const query = `
        [out:json];
        area[name="${city}"]->.searchArea;
        (
          way["waterway"="river"](area.searchArea);
          way["natural"="water"](area.searchArea);
        );
        out tags;
        `;

        try {
            const res = await axios.post(
                "https://overpass-api.de/api/interpreter",
                query,
                { headers: { "Content-Type": "text/plain" } }
            );

            setResources(res.data.elements);
        } catch {
            setError("Unable to fetch water resources");
        }
    };

    return (
        <div>
            <h2>Water Resources</h2>

            <input
                placeholder="Enter City Name"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />
            <button onClick={fetchWaterResources}>Search</button>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <ul>
                {resources.map((item, index) => (
                    <li key={index}>{item.tags?.name || "Unnamed Water Resource"}</li>
                ))}
            </ul>
        </div>
    );
};

export default WaterResources;
