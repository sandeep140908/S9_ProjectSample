import React, { useState } from "react";
import axios from "axios";

const Education = () => {
    const [city, setCity] = useState("");
    const [institutions, setInstitutions] = useState([]);
    const [error, setError] = useState("");

    const fetchInstitutions = async () => {
        if (!city) {
            setError("Please enter a city name");
            return;
        }

        setError("");
        setInstitutions([]);

        const query = `
        [out:json];
        area[name="${city}"]->.searchArea;
        (
          node["amenity"="school"](area.searchArea);
          node["amenity"="college"](area.searchArea);
          node["amenity"="university"](area.searchArea);
        );
        out tags;
        `;

        try {
            const res = await axios.post(
                "https://overpass-api.de/api/interpreter",
                query,
                { headers: { "Content-Type": "text/plain" } }
            );

            setInstitutions(res.data.elements);
        } catch {
            setError("Unable to fetch educational institutions");
        }
    };

    return (
        <div>
            <h2>Educational Institutions</h2>

            <input
                placeholder="Enter City Name"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />
            <button onClick={fetchInstitutions}>Search</button>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <ul>
                {institutions.map((item, index) => (
                    <li key={index}>{item.tags?.name || "Unnamed Institution"}</li>
                ))}
            </ul>
        </div>
    );
};

export default Education;
