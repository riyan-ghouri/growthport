'use client';

import React, { useState, useEffect } from "react";
import { useServices } from "../hooks/useServices"; // Custom hook for fetching services
import toast from 'react-hot-toast';
import { useUserDetails } from "../components/userDetails";
import { useCheckRole } from "../hooks/useCheckRole";
import Loading from "../components/Loading";

export default function PlaceOrder() {
  const [service, setService] = useState(""); // Selected service ID
  const [searchId, setSearchId] = useState(""); // Service ID for search
  const [link, setLink] = useState(""); // Link to be inserted
  const [quantity, setQuantity] = useState(100); // Default quantity
  const [price, setPrice] = useState(0); // Calculated price based on rate

  const { services, loading: servicesLoading, error: servicesError } = useServices(); // Fetch services using the custom hook

  useCheckRole();

  const { userDetails, loading: userLoading } = useUserDetails();

  // Sort services to show the latest first based on createdAt (or another timestamp field)
  const sortedServices = services.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  // Ensure searchId is valid and not undefined before using it
  const filteredServices = sortedServices.filter(s =>
    s.item && s.item.toLowerCase().includes(searchId?.toLowerCase() || "") // Check that s.item is defined and use safe toLowerCase
  );

  // Set the service ID when a match is found from the search
  useEffect(() => {
    const exactMatch = sortedServices.find(s => s.item?.toLowerCase() === searchId?.toLowerCase());
    if (exactMatch) {
      setService(exactMatch.item);
    } else if (searchId === "") {
      setService(""); // Reset the service ID if searchId is empty
    }
  }, [searchId, sortedServices]);

  // Get the selected service
  const selectedService = sortedServices.find(s => s.item === service);

  // Calculate price whenever selected service or quantity changes
  useEffect(() => {
    if (selectedService && quantity > 0) {
      const calculatedPrice = (selectedService.rate / 1000) * quantity; // Calculate price based on rate and quantity
      setPrice(Number(calculatedPrice.toFixed(2)));
    } else {
      setPrice(0);
    }
  }, [selectedService, quantity]);

  // Handle form submission and place the order
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Ensure required fields are set
    if (!service || !link || !quantity || !price) {
      toast.error("All fields are required: service, link, quantity, and price.");
      return;
    }

    // Check if quantity is a valid number
    if (isNaN(quantity) || quantity <= 0) {
      toast.error("Invalid quantity. Please enter a valid number.");
      return;
    }

    // Check if the user has enough balance
    if (userDetails.balance <= 0 || userDetails.balance < price) {
      toast.error("You have insufficient balance.");
      return;
    }

    // Prepare the order data
    const orderData = {
      id: selectedService?.item, // Correct service ID
      service: selectedService?.category, // Correct service category
      link,
      quantity,
      totalPrice: price,
    };

    const token = document.cookie.split(';').find(cookie => cookie.trim().startsWith('token='));

    if (!token) {
      toast.error("You are not authorized. Please login.");
      return;
    }

    try {
      // Call the backend API to place the order
      const response = await fetch("/api/order", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token.split('=')[1]}`, // Send the token in the Authorization header
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (response.ok) {
        // After successful order, update balance
        const balanceUpdateResponse = await fetch("/api/fund/sub-balance", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${token.split('=')[1]}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ amount: price }), // Subtract the balance based on the order price
        });

        const balanceUpdateData = await balanceUpdateResponse.json();

        if (balanceUpdateResponse.ok) {
          toast.success(`Order placed for "${selectedService?.name}" at $${price}. Balance updated successfully.`);
          
          // Clear form fields after success
          setService("");
          setLink("");
          setQuantity(100);
          setPrice(0);
          setSearchId("");
        } else {
          toast.error(balanceUpdateData.message || "Failed to update balance.");
        }
      } else {
        toast.error(data.message || "Failed to place order.");
      }
    } catch (error) {
      toast.error("Error placing order: " + error.message);
    }
  };

  // Show loading state or handle errors if services are still loading
  if (userLoading || !userDetails || servicesLoading) {
    return <Loading />;
  }

  if (servicesError) {
    return <p>Error loading services: {servicesError}</p>;
  }

  return (
    <main className="max-h-screen bg-gray-50 flex justify-center items-start">
      <div className="w-full p-4 h-[95vh] overflow-y-auto bg-white">
        <h2 className="text-2xl font-semibold text-teal-700 mb-6">Place New Order</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Search by Service ID */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Search Service by ID
            </label>
            <input
              type="text"
              placeholder="Enter service ID..."
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          {/* Service Select */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Service
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-teal-600"
              required
            >
              <option value="">Select a service</option>
              {sortedServices.map(({ item, name }) => (
                <option key={item} value={item}>
                  {name} ({item})
                </option>
              ))}
            </select>
          </div>

          {/* Service Details */}
          {selectedService && (
            <div className="bg-teal-50 border border-teal-200 rounded-lg p-6 shadow-lg">
              <h3 className="font-semibold text-teal-700 mb-4 text-xl">{selectedService.name}</h3>
              <div className="space-y-2">
                <p className="text-gray-600"><strong>ID:</strong> <span className="font-medium">{selectedService.item}</span></p>
                <p className="text-gray-600"><strong>Category:</strong> <span className="font-medium">{selectedService.category}</span></p>
                <p className="text-gray-600"><strong>Price Per 1000:</strong> <span className="font-medium">${selectedService.rate.toFixed(2)}</span></p>
                <p className="text-gray-600"><strong>Quantity Range:</strong> <span className="font-medium">{selectedService.min} - {selectedService.max}</span></p>
                <p className="text-gray-600"><strong>Average Time:</strong> <span className="font-medium">{selectedService.averageTime}</span></p>
                <p className="mt-4 text-gray-700">{selectedService.description}</p>
              </div>
            </div>
          )}

          {/* Link, Quantity & Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 font-medium text-gray-700">Link</label>
              <input
                type="url"
                placeholder="Insert link"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-teal-600"
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-medium text-gray-700">Quantity</label>
              <input
                type="number"
                min="10"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-teal-600"
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-medium text-gray-700">Category</label>
              <input
                type="text"
                value={selectedService?.category || 'N/A'}
                readOnly
                className="w-full border border-gray-300 rounded-md p-2 bg-gray-100 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium text-gray-700">Price</label>
              <input
                type="number"
                value={price}
                readOnly
                className="w-full border border-gray-300 rounded-md p-2 bg-gray-100 cursor-not-allowed"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-teal-700 text-white font-semibold py-2 rounded-md hover:bg-teal-800 transition"
          >
            Place Order
          </button>
        </form>
      </div>
    </main>
  );
}
