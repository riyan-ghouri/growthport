"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaHome, FaUsers, FaBox, FaChartBar, FaFileAlt, FaSignOutAlt } from "react-icons/fa"; // Import necessary icons
import { usePathname } from "next/navigation"; // Import usePathname to check current route

const Sidebar = () => {
  const router = useRouter();
  const pathname = usePathname(); // Get the current path

  const handleLogout = () => {
    // Add logout logic here, e.g., remove token from cookies
    document.cookie = "token=; path=/; max-age=0;";  // Remove token cookie
    router.push("/login");  // Redirect to login page
  };

  // Function to determine if the link is active (based on pathname)
  const isActive = (route) => {
    // Check if pathname matches route or starts with the route
    return pathname === route || pathname.startsWith(route);
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="w-64 bg-primary-dark-teal text-white min-h-screen p-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Admin Dashboard</h2>
          <button onClick={handleLogout} className="text-sm text-white hover:text-gray-300">
            <FaSignOutAlt className="inline-block mr-2" /> Logout
          </button>
        </div>
        <nav>
          <ul className="space-y-4">
            <li>
              <Link 
                href="/admin" 
                className={`flex items-center px-4 py-2 rounded-md ${isActive('/admin') ? 'bg-medium-teal' : 'hover:bg-medium-teal'}`}
              >
                <FaHome className="mr-3" /> Dashboard
              </Link>
            </li>
            <li>
              <Link 
                href="/admin/users" 
                className={`flex items-center px-4 py-2 rounded-md ${isActive('/admin/users') ? 'bg-medium-teal' : 'hover:bg-medium-teal'}`}
              >
                <FaUsers className="mr-3" /> Users
              </Link>
            </li>
            <li>
              <Link 
                href="/admin/orders"  
                className={`flex items-center px-4 py-2 rounded-md ${isActive('/admin/orders') ? 'bg-medium-teal' : 'hover:bg-medium-teal'}`}
              >
                <FaBox className="mr-3" /> Orders  {/* Changed from settings to orders */}
              </Link>
            </li>
            <li>
              <Link 
                href="/admin/transactions"  
                className={`flex items-center px-4 py-2 rounded-md ${isActive('/admin/transactions') ? 'bg-medium-teal' : 'hover:bg-medium-teal'}`}
              >
                <FaFileAlt className="mr-3" /> Transactions  
              </Link>
            </li>
            <li>
              <Link 
                href="/admin/analytics" 
                className={`flex items-center px-4 py-2 rounded-md ${isActive('/admin/analytics') ? 'bg-medium-teal' : 'hover:bg-medium-teal'}`}
              >
                <FaChartBar className="mr-3" /> Analytics
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
