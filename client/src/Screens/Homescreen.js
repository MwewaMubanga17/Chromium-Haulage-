import React, { useState, useEffect } from "react";
import axios from "axios";

function Homescreen() {
  const [assets, setAssets] = useState(null);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const response = await axios.get("/api/assets");
        setAssets(response.data.data); // Unwraps the data property
      } catch (error) {
        console.error("Error fetching assets:", error);
      }
    };

    fetchAssets();
  }, []);

  return (
    <div className="container py-5 text-light">
      <h2 className="mb-4">Available Equipment ({assets?.length || 0})</h2>

      <div className="row g-4">
        {assets?.map((item) => (
          <div className="col-md-4" key={item._id}>
            <div className="card bg-dark text-light border-secondary h-100 p-3">
              <h5 className="card-title">{item.vehicle}</h5>
              <p className="text-secondary mb-1">
                {item.fleetManager?.companyName || "Independent Fleet"} • {item.payload}
              </p>
              <p className="fw-bold text-info mt-2 mb-0">
                ZMW {item.rate?.toLocaleString()} {item.pricingUnit?.replace("_", " ")}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Homescreen;