import { useState, useEffect } from 'react';
import Cookies from 'js-cookie'; // Import js-cookie for easy cookie management

export const useOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // We get the token only on the client side
  const [token, setToken] = useState(null);

  useEffect(() => {
    // Get the token from the cookies when the component mounts
    const tokenFromCookie = Cookies.get('token');  // This will fetch the JWT token from the cookies
    setToken(tokenFromCookie);

    // If there's no token, we won't attempt to fetch orders
    if (!tokenFromCookie) {
      setError('No token found');
      setLoading(false);
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/order/user', {
          method: 'GET',
          credentials: 'include', // Ensures cookies are sent with the request
          headers: {
            Authorization: `Bearer ${tokenFromCookie}`, // Pass the token in the Authorization header
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch orders');
        }

        const data = await response.json();

        if (data.orders) {
          setOrders(data.orders);  // Store fetched orders
        } else {
          setError('No orders found');
        }
      } catch (err) {
        console.error('Error fetching orders:', err);
        setError(err.message); // Handle error
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []); // Only run once on component mount (on the client side)

  return { orders, loading, error };
};
