import React, { useEffect, useState } from "react";
import "./App.css";
import CountryCard from "./components/CountryCard";

function App() {
  const [countries, setCountries] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(
      "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries"
    )
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        setFiltered(data);
      })
      .catch((err) => console.error("Error fetching countries:", err));
  }, []);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearch(term);

    const results = countries.filter((country) =>
      country.common.toLowerCase().includes(term)
    );
    setFiltered(results);
  };

  return (
    <div className="app">
      <h1>🌍 XCountriesSearch</h1>

      <input
        type="text"
        className="searchBar"
        placeholder="Search for a country..."
        value={search}
        onChange={handleSearch}
      />

      <div className="countriesGrid">
        {filtered.length > 0 ? (
          filtered.map((country, index) => (
            <CountryCard
              key={index}
              name={country.common}
              flag={country.png}
            />
          ))
        ) : (
          <p className="noResult">No countries found</p>
        )}
      </div>
    </div>
  );
}

export default App;
