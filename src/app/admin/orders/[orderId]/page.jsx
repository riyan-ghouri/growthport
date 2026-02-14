'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';  // Import useParams for URL params

const OrderDetailsPage = () => {
  const [order, setOrder] = useState(null);  // Store order details
  const [loading, setLoading] = useState(true);  // To track loading state
  const [error, setError] = useState(null);  // To store any errors
  const [mounted, setMounted] = useState(false);  // Track if component is mounted

  const { orderId } = useParams();  // Get the orderId from URL params

  // Ensure the router is only used client-side
  useEffect(() => {
    setMounted(true);  // Set mounted to true after the component is mounted
  }, []);

  // Fetch order details once the component is mounted and orderId is available
  useEffect(() => {
    if (!mounted || !orderId) return;  // Wait until mounted and orderId is available

    const fetchOrderDetails = async () => {
      try {
        const response = await fetch(`/api/order/${orderId}`);  // Fetch order details from the API
        const data = await response.json();

        if (response.ok) {
          setOrder(data.order);  // Set the order data if response is successful
        } else {
          setError(data.message || 'Failed to fetch order details.');  // Handle errors
        }
      } catch (err) {
        setError('Error fetching order details: ' + err.message);  // Catch any errors during the fetch
      } finally {
        setLoading(false);  // Set loading to false after fetch completes
      }
    };

    fetchOrderDetails();
  }, [mounted, orderId]);  // Only re-run this effect when mounted is true and orderId is available

  if (loading) {
    return <p className="text-center text-teal-500">Loading order details...</p>;  // Show loading message while fetching data
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;  // Show error message if there's an issue
  }

  if (!order) {
    return <p className="text-center text-gray-500">No order found.</p>;  // If no order is returned, display this message
  }

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-lg rounded-lg border">
      <h1 className="text-3xl font-bold text-teal-700 mb-8 text-center">Order Details</h1>

      <div className="space-y-6">
        {/* Order Details Section */}
        <div className="bg-teal-50 p-6 rounded-md shadow-md">
          <h2 className="text-xl font-semibold text-teal-600 mb-4">Order ID: {order._id}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <p><strong className="text-teal-600">Customer ID:</strong> {order.user}</p>
            <p><strong className="text-teal-600">Total Price:</strong> ${order.totalPrice}</p>
            <p><strong className="text-teal-600">Status:</strong> 
              <span 
                className={`px-3 py-1 rounded-md ${
                  order.status === 'pending' ? 'bg-yellow-400' : 
                  order.status === 'completed' ? 'bg-green-500' : 'bg-red-500'
                } text-white`}
              >
                {order.status}
              </span>
            </p>
            <p><strong className="text-teal-600">Quantity:</strong> {order.quantity}</p>
            <p><strong className="text-teal-600">Start:</strong> {order.start}</p>
            <p><strong className="text-teal-600">Remaining:</strong> {order.remaining}</p>
            <p><strong className="text-teal-600">Link:</strong> {order.link}</p>
            <p><strong className="text-teal-600">Service:</strong> {order.service}</p>
          </div>
          
          <p><strong className="text-teal-600">Created At:</strong> {new Date(order.createdAt).toLocaleString()}</p>
        </div>

        {/* Other Information Section */}

      </div>
    </div>
  );
};

export default OrderDetailsPage;
