'use client';

import React, { useState } from "react";
import { FaBox, FaClipboardList, FaDollarSign } from "react-icons/fa";
import { useUserDetails } from "../components/userDetails";
import { useOrders } from "../hooks/useOrders"; // Import the custom hook to fetch orders
import Loading from "../components/Loading";
import { useCheckRole } from "../hooks/useCheckRole";

export default function Dashboard() {
  const [searchId, setSearchId] = useState("");

  useCheckRole(); // Check user role and redirect if necessary

  const { orders, loading: ordersLoading, error: ordersError } = useOrders(); // Use the custom hook to fetch orders
  const { userDetails, loading: userLoading } = useUserDetails();



  if (userLoading || ordersLoading) {
    return <Loading />;
  }

  return (
    <div className="bg-gray-50 rounded-lg">
      <h2 className="mb-4 text-teal-700 text-lg font-semibold text-left">Dashboard</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow flex items-center gap-4">
          <FaBox className="text-teal-700 text-3xl" />
          <div>
            <p className="text-gray-600">Available Balance</p>
            <p className="text-xl flex gap-2 font-bold">
              <span>{userDetails?.currency || "PKR"}</span>
              <span>{userDetails?.balance || 0}</span>
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow flex items-center gap-4">
          <FaClipboardList className="text-teal-700 text-3xl" />
          <div>
            <p className="text-gray-600">Total Orders</p>
            <p className="text-xl font-bold">{orders.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow flex items-center gap-4">
          <FaDollarSign className="text-teal-700 text-3xl" />
          <div>
            <p className="text-gray-600">Total Spend</p>
            <p className="text-xl font-bold">$12,500</p>
          </div>
        </div>
      </div>

      {/* Manage Orders & Services */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Manage Orders */}
        <div className="bg-white rounded-lg shadow p-6 col-span-2">
          <h3 className="font-semibold mb-4">Manage Orders</h3>
          <input
            type="search"
            placeholder="Search by Order ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-teal-600"
          />

          {/* Scrollable Table Container */}
          <div className="max-h-[300px] overflow-y-auto">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-white text-teal-800 z-10">
                <tr className="border-b border-gray-300">
                  <th className="py-2 px-3">ID</th>
                  <th className="py-2 px-3">Service</th>
                  <th className="py-2 px-3">Link</th>
                  <th className="py-2 px-3">Quantity</th>
                  <th className="py-2 px-3">Start</th>
                  <th className="py-2 px-3">Remaining</th>
                  <th className="py-2 px-3">Price</th>
                  <th className="py-2 px-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  if (searchId && !order.id.includes(searchId)) return null; // Filter by search ID
                  return (
                    <tr key={order._id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-2 px-3">{order.id}</td>
                      <td className="py-2 px-3">{order.service}</td>
                      <td className="py-2 px-3 text-sm text-blue-500">
                        <a
                          href={order.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          {order.link.length > 20 ? `${order.link.slice(0, 20)}...` : order.link}
                        </a>
                      </td>

                      <td className="py-2 px-3">{order.quantity}</td>
                      <td className="py-2 px-3">{order.start}</td>
                      <td className="py-2 px-3">{order.remaining}</td>
                      <td className="py-2 px-3">{order.totalPrice}</td>
                      <td className="py-2 px-3">
                        <span
                          className={`px-2 py-1 rounded-full uppercase text-xs ${order.status === "completed"
                            ? "bg-green-100 text-green-700"
                            : order.status === "pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                            }`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Manage Services */}
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold mb-4 flex justify-between items-center">
            Manage Services
          </h3>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold mb-4">Instructions</h3>

            <div className="text-gray-700 text-sm leading-relaxed space-y-2">
              <p>
                📝 <strong>How to use our services:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Browse the list of available social media services (e.g., followers, likes, views).
                </li>
                <li>
                  Select the service you want to purchase and click the{" "}
                  <span className="text-teal-700 font-semibold">Order</span>{" "}
                  button.
                </li>
                <li>
                  Fill in the required details such as link, quantity, and platform information.
                </li>
                <li>
                  You can track your order status in the{" "}
                  <strong>Order Log</strong> section.
                </li>
              </ul>
              <p className="text-sm text-gray-500 mt-2 italic">
                If you need help, feel free to contact our support team from the
                Help menu.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
