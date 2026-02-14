"use client";

import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { FaEdit, FaBan, FaUnlock } from "react-icons/fa";
import Loading from "../components/Loading";
import EditModal from "../components/EditModal";

const Page = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("/api/auth/users");
        const data = await response.json();
        if (response.ok) {
          setUsers(data.users);
        } else {
          setError(data.message || "Failed to fetch users.");
        }
      } catch {
        setError("Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const toggleBlock = async (userId, currentlyBlocked) => {
    const action = currentlyBlocked ? "blocked" : "unblocked";
    toast.loading(`${action} user...`, { id: "block" });

    try {
      const res = await fetch("/api/auth/block-user", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, blocked: !currentlyBlocked }),
      });

      const data = await res.json();
      if (res.ok) {
        setUsers((prev) =>
          prev.map((u) =>
            u._id === userId ? { ...u, blocked: !currentlyBlocked } : u
          )
        );
        toast.success(`User ${currentlyVerified ? "blocked" : "unblocked"} ✅`, { id: "block" });
      } else {
        toast.error(data.message || "Failed to update status.", { id: "block" });
      }
    } catch {
      toast.error("Error updating user", { id: "block" });
    }
  };

  const updateBalance = async (newBalance) => {
    const user = editingUser;
    setEditingUser(null);

    if (isNaN(newBalance)) {
      toast.error("Invalid balance input");
      return;
    }

    toast.loading("Updating balance...", { id: "balance" });

    try {
      const res = await fetch(`/api/fund/add-balance`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user._id, balance: parseFloat(newBalance) }),
      });

      const data = await res.json();
      if (res.ok) {
        setUsers((prev) =>
          prev.map((u) =>
            u._id === user._id ? { ...u, balance: parseFloat(newBalance) } : u
          )
        );
        toast.success("Balance updated ✅", { id: "balance" });
      } else {
        toast.error(data.message || "Failed to update balance.", { id: "balance" });
      }
    } catch {
      toast.error("Error updating balance", { id: "balance" });
    }
  };

  if (loading) return <Loading />;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="container mx-auto p-2">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">👥 User Management</h1>

      <div className="overflow-x-auto bg-white shadow-md rounded-xl">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-100 text-gray-700 uppercase tracking-wider text-left">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3">Balance</th>
              <th className="px-6 py-3">Currency</th>
              <th className="px-6 py-3">Verified</th>
              <th className="px-6 py-3">Created</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map((user) => (
              <tr
                key={user._id}
                className="hover:bg-purple-50 transition duration-200"
              >
                <td className="px-4 py-4 font-medium text-gray-800">{user.name}</td>
                <td className="px-4 py-4 text-gray-600">{user.email}</td>
                <td className="px-4 py-4 text-gray-600 capitalize">{user.role}</td>
                <td className="px-4 py-4 text-gray-800 font-semibold">
                  ${user.balance}
                </td>
                <td className="px-4 py-4 text-gray-500">{user.currency}</td>
                <td className="px-4 py-4">
                  <span
                    className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${user.varified
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                      }`}
                  >
                    {user.varified ? "Yes" : "No"}
                  </span>
                </td>
                <td className="px-4 py-4 text-gray-500">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-4 flex gap-2">
                  <button
                    onClick={() => toggleBlock(user._id, user.blocked)}
                    className="text-red-600 hover:text-red-800"
                    title={user.blocked ? "Block" : "Unblock"}
                  >
                    {user.blocked ? <FaBan /> : <FaUnlock />}
                  </button>
                  <button
                    onClick={() => setEditingUser(user)}
                    className="text-blue-600 hover:text-blue-800"
                    title="Edit Balance"
                  >
                    <FaEdit />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <EditModal
        show={!!editingUser}
        onClose={() => setEditingUser(null)}
        onSubmit={updateBalance}
        defaultValue={editingUser?.balance}
      />
    </div>
  );
};

export default Page;
