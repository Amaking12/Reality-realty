import React, { useEffect, useState } from "react";

function App() {
  const [houses, setHouses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await fetch(
          "https://zillow56.p.rapidapi.com/search?location=United%20States&status=forSale",
          {
            method: "GET",
            headers: {
              "X-RapidAPI-Key": process.env.REACT_APP_RAPIDAPI_KEY,
              "X-RapidAPI-Host": process.env.REACT_APP_RAPIDAPI_HOST,
            },
          }
        );

        if (!response.ok) throw new Error("Failed to fetch listings");

        const data = await response.json();
        setHouses(data.results || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  if (loading) return <h2>Loading listings...</h2>;
  if (error) return <h2 style={{ color: "red" }}>Error: {error}</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>🏡 United States House Listings</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
        {houses.map((house, idx) => (
          <div key={idx} style={{ border: "1px solid #ccc", borderRadius: "10px", padding: "10px" }}>
            <img
              src={house.imgSrc || "https://via.placeholder.com/300"}
              alt="House"
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h2>{house.price || "N/A"}</h2>
            <p>{house.address || "No address available"}</p>
            <p>{house.beds || "?"} beds • {house.baths || "?"} baths</p>
            <p>{house.area || "?"} sqft</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
