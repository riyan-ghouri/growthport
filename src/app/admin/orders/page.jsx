'use client';

import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';  // Import toast for showing notifications
import { useRouter } from "next/navigation";  // Import useRouter for navigation

const OrderManagementPage = () => {
  const [orders, setOrders] = useState([]);  // Store orders fetched from API
  const [loading, setLoading] = useState(true);  // To track loading state
  const [error, setError] = useState(null);  // To store any errors
  const [searchQuery, setSearchQuery] = useState(''); 
   // To store the search query
  const router = useRouter();  // Initialize useRouter for navigation

  useEffect(() => {
    // Fetch orders from the API when the component is mounted
    const fetchOrders = async () => {
      try {
        const response = await fetch('/api/order/get');  // API endpoint for fetching orders
        const data = await response.json();

        if (response.ok) {
          setOrders(data.orders || []);  // Set orders in state
        } else {
          setError(data.message || 'Failed to fetch orders.');
          toast.error(data.message || 'Failed to fetch orders.');
        }
      } catch (err) {
        setError('Error fetching orders: ' + err.message);
        toast.error('Error fetching orders: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);  // Empty array means this effect runs once when the component mounts

  const handleUpdateStatus = async (orderId, newStatus) => {
    // Send the updated status to the API
    try {
      const response = await fetch('/api/order/update', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: orderId,      // Order ID to update
          status: newStatus, // New status to set
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Update the status locally after successful API call
        setOrders(orders.map(order => 
          order._id === orderId ? { ...order, status: newStatus } : order
        ));
        toast.success(`Order status updated to ${newStatus}`);
      } else {
        toast.error(data.message || 'Failed to update order status.');
      }
    } catch (err) {
      toast.error('Error updating order status: ' + err.message);
    }
  };

  // Filter orders based on the search query
  const filteredOrders = orders.filter(order =>
    order._id.toLowerCase().includes(searchQuery.toLowerCase())  // Case-insensitive search
  );

  const handleRowClick = (orderId) => {
    // Navigate to the order details page with the order ID
    router.push(`/admin/orders/${orderId}`);
  };

  if (loading) {
    return <p>Loading orders...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-teal-700 mb-6">Order Management</h1>

      {/* Search Field */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by Order ID"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}  // Update search query on input change
          className="px-4 py-2 border rounded-md w-full sm:w-1/2"
        />
      </div>

      {/* Scrollable Order Table */}
      <div className="overflow-x-auto max-h-[500px] overflow-y-auto bg-white border border-gray-200 shadow-md">
        <table className="min-w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-6 py-4 border text-left text-lg">Order ID</th>
              <th className="px-6 py-4 border text-left text-lg">Customer Name</th>
              <th className="px-6 py-4 border text-left text-lg">Total Price</th>
              <th className="px-6 py-4 border text-left text-lg">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(order => (
              <tr key={order._id} className="hover:bg-gray-50 transition duration-200 cursor-pointer" onClick={() => handleRowClick(order._id)}>
                <td className="px-6 py-4 border">{order._id}</td>
                <td className="px-6 py-4 border">{order.user}</td>
                <td className="px-6 py-4 border">${order.totalPrice}</td>

                <td className="px-6 py-4 border flex gap-2">
                  <select
                    value={order.status}  // Set the selected option based on order.status
                    onChange={(e) => handleUpdateStatus(order._id, e.target.value)}  // Update status on change
                    className="px-4 py-2 border rounded-md text-sm"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderManagementPage;
