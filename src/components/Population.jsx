import React, { useState } from "react";
import axios from "axios";

const GenderPopulation = () => {
    const [country, setCountry] = useState("");
    const [male, setMale] = useState(null);
    const [female, setFemale] = useState(null);
    const [error, setError] = useState("");

    const countryMap = {
        INDIA: "IN",
        USA: "US",
        AMERICA: "US",
        UK: "GB",
        UNITEDKINGDOM: "GB",
        JAPAN: "JP"
    };

    const getPopulation = async () => {
        if (!country) {
            setError("Please enter a country name or code");
            return;
        }

        const code = countryMap[country.toUpperCase()] || country.toUpperCase();

        try {
            const maleRes = await axios.get(
                `https://api.worldbank.org/v2/country/${code}/indicator/SP.POP.TOTL.MA.IN`,
                { params: { format: "json", per_page: 1 } }
            );

            const femaleRes = await axios.get(
                `https://api.worldbank.org/v2/country/${code}/indicator/SP.POP.TOTL.FE.IN`,
                { params: { format: "json", per_page: 1 } }
            );

            const maleValue = maleRes.data?.[1]?.[0]?.value;
            const femaleValue = femaleRes.data?.[1]?.[0]?.value;

            if (!maleValue || !femaleValue) {
                throw new Error();
            }

            setMale(maleValue);
            setFemale(femaleValue);
            setError("");

        } catch {
            setError("Invalid country name or code");
            setMale(null);
            setFemale(null);
        }
    };

    return (
        <div>
            <h2>Gender Population</h2>

            <input
                type="text"
                placeholder="Enter country (IN / INDIA / US)"
                value={country}
                onChange={(e) => setCountry(e.target.value.toUpperCase())}
            />

            <button onClick={getPopulation}>Get Population</button>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {male && female && (
                <>
                    <h3>Male Population: {male.toLocaleString()}</h3>
                    <h3>Female Population: {female.toLocaleString()}</h3>
                </>
            )}
        </div>
    );
};

export default GenderPopulation;
