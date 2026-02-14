'use client';

import { useState, useEffect } from 'react';

export const useServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch("/api/service/get-service"); // Replace with your services API endpoint
        const data = await response.json();

        if (response.ok) {
          setServices(data.services || []); // Assuming your API response contains an array of services in 'services'
        } else {
          setError(data.message || "Failed to fetch services.");
        }
      } catch (err) {
        setError("Error fetching services: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return { services, loading, error };




   
};
