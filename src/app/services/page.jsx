"use client";
import React, { useState, useEffect } from 'react';
import { FaInstagram, FaYoutube, FaTwitter } from 'react-icons/fa';
import Loading from '../components/Loading';

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchId, setSearchId] = useState('');
  const [searchCategory, setSearchCategory] = useState('');

  useEffect(() => {
    async function fetchServices() {
      try {
        const res = await fetch("/api/service/get-service");
        const data = await res.json();

        if (res.ok) {
          setServices(data.services || []);
        } else {
          console.error("Failed to fetch services:", data.message);
        }
      } catch (err) {
        console.error("Error fetching services:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchServices();
  }, []);

  const getIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'instagram':
        return <FaInstagram className="text-light-teal" />;
      case 'youtube':
        return <FaYoutube className="text-warning-yellow" />;
      case 'twitter':
        return <FaTwitter className="text-light-teal" />;
      default:
        return null;
    }
  };

  const categories = [...new Set(services.map(s => s.category.toLowerCase()))];

  const filteredServices = services.filter(service => {
    const matchesId = service.item.toLowerCase().includes(searchId.toLowerCase());
    const matchesCategory = searchCategory ? service.category.toLowerCase() === searchCategory : true;
    return matchesId && matchesCategory;
  });

  if (loading) return <Loading />;

  return (
    <div className="flex h-auto md:h-[95vh]  bg-white rounded-lg">
      <main className="flex-1 w-full p-4 sm:p-6 ">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-teal-800 text-center sm:text-left">Available Services</h1>

        {/* 🔍 Search Filters */}
        <div className="mb-4 sm:mb-6 grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          <input
            type="text"
            placeholder="Search by Service ID"
            className="w-full px-3 py-2 border-2 outline-none border-medium-teal rounded-md text-sm sm:text-base text-text-dark-charcoal"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
          />
          <select
            className="w-full px-3 py-2 border-2 outline-none border-medium-teal rounded-md text-sm sm:text-base text-text-dark-charcoal"
            value={searchCategory}
            onChange={(e) => setSearchCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Services Table */}
        <div className="bg-background-cream rounded-lg shadow-md overflow-x-auto max-h-[70vh]">
          <div className="min-w-full overflow-y-auto">
            <table className="min-w-[600px] sm:min-w-full text-sm sm:text-base">
              <thead className="sticky top-0 bg-light-teal z-10">
                <tr className="text-text-dark-charcoal">
                  <th className="p-3 sm:p-4 text-left">Service ID</th>
                  <th className="p-3 sm:p-4 text-left">Service Name</th>
                  <th className="p-3 sm:p-4 text-left">Category</th>
                  <th className="p-3 sm:p-4 text-left">Description</th>
                  <th className="p-3 sm:p-4 text-left">Price per (1000)</th>
                  <th className="p-3 sm:p-4 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredServices.map((service) => (
                  <tr
                    key={service._id}
                    className="border-b hover:bg-hover hover:text-white transition duration-150"
                  >
                    <td className="p-3 sm:p-4 text-text-dark-charcoal hover:text-white">
                      <span className=' bg-teal-800 text-white rounded-md p-2'>{service.item}</span>
                    </td>
                    <td className="p-3 sm:p-4 flex items-center gap-2 text-text-dark-charcoal hover:text-white">
                      {getIcon(service.category)}
                      {service.name}
                    </td>
                    <td className="p-3 sm:p-4 text-text-dark-charcoal hover:text-white">
                      {service.category}
                    </td>
                      <td className="p-3 sm:p-4 text-text-dark-charcoal hover:text-white">
                        {service.description}
                      </td>
                    <td className="p-3 sm:p-4 text-text-dark-charcoal hover:text-white">
                      {service.rate}
                    </td>
                    <td className="p-3 sm:p-4  "><span className={`p-2 rounded-md text-white uppercase sm:p-3 ${service.status === 'inactive'
                        ? 'bg-red-500 hover:bg-red-600'
                        : 'bg-green-500 hover:bg-green-600'
                        }`}> {service.status}</span></td>
                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
