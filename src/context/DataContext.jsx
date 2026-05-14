import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const DataContext = createContext();

const DUMMY_PRODUCTS = [
  {
    _id: '1',
    name: 'Handmade Jute Bag',
    description: 'Eco-friendly and stylish jute bag handcrafted by local artisans.',
    price: 1200,
    category: 'Bags',
    stock: 15,
    images: ['https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000'],
    color: 'Beige'
  },
  {
    _id: '2',
    name: 'Bamboo Basket',
    description: 'Traditionally woven bamboo basket for home decor.',
    price: 850,
    category: 'Baskets',
    stock: 5,
    images: ['https://images.unsplash.com/photo-1591084728795-1149f32d9866?q=80&w=1000'],
    color: 'Natural'
  }
];

export const DataProvider = ({ children }) => {
  const { user } = useAuth();
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('hk_products');
    return saved ? JSON.parse(saved) : DUMMY_PRODUCTS;
  });
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('hk_orders');
    return saved ? JSON.parse(saved) : [];
  });
  const [users, setUsers] = useState([]);
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('hk_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [notifications, setNotifications] = useState([]);
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('hk_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  // Derived sales from paid orders
  const sales = orders
    .filter(o => o.isPaid || o.paymentMethod === 'Cash on Delivery')
    .flatMap(o => o.orderItems.map(item => ({
      id: o._id + item.product,
      productName: item.name,
      quantity: item.qty,
      total: item.price * item.qty,
      date: o.createdAt
    })));

  const config = { headers: { Authorization: `Bearer ${user?.token}` } };

  const fetchNotifications = async () => {
    if (!user) return;
    try {
      const { data } = await axios.get('http://localhost:5000/api/notifications', config);
      setNotifications(data);
    } catch (error) {
      // Mock notifications for demo mode if empty
      if (notifications.length === 0) {
        setNotifications([
          { _id: '1', title: 'New Order Received', message: 'Order #HK-29384 has been placed.', isRead: false, createdAt: new Date().toISOString() },
          { _id: '2', title: 'Low Stock Alert', message: 'Handmade Jute Bag is running low (5 left).', isRead: false, createdAt: new Date().toISOString() },
          { _id: '3', title: 'New Customer', message: 'A new user has registered on the platform.', isRead: true, createdAt: new Date().toISOString() }
        ]);
      }
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem('hk_notifications');
    if (saved) setNotifications(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('hk_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const markNotificationRead = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/notifications/${id}/read`, {}, config);
      setNotifications(notifications.map(n => n._id === id ? { ...n, isRead: true } : n));
    } catch (error) {
      console.log('Error marking notification read');
    }
  };

  const fetchAdminStats = async () => {
    if (!user || user.role !== 'admin') return;
    try {
      const { data } = await axios.get('http://localhost:5000/api/orders/stats', config);
      setStats(data);
    } catch (error) {
      console.log('Error fetching admin stats');
    }
  };

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/products');
      setProducts(data);
      localStorage.setItem('hk_products', JSON.stringify(data));
    } catch (error) {
      console.log('Demo Mode: Using local products');
    }
  };

  const fetchOrders = async () => {
    if (!user) return;
    try {
      const url = user.role === 'admin' 
        ? 'http://localhost:5000/api/orders' 
        : 'http://localhost:5000/api/orders/myorders';
      const { data } = await axios.get(url, config);
      setOrders(data);
      localStorage.setItem('hk_orders', JSON.stringify(data));
    } catch (error) {
      console.log('Demo Mode: Using local orders');
    }
  };

  const fetchUsers = async () => {
    if (!user || user.role !== 'admin') return;
    try {
      const { data } = await axios.get('http://localhost:5000/api/users', config);
      setUsers(data);
    } catch (error) {
      console.log('Error fetching users');
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (user) {
      fetchOrders();
      fetchNotifications();
      if (user.role === 'admin') {
        fetchAdminStats();
        fetchUsers();
      }
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('hk_products', JSON.stringify(products));
    localStorage.setItem('hk_orders', JSON.stringify(orders));
    localStorage.setItem('hk_cart', JSON.stringify(cart));
    localStorage.setItem('hk_wishlist', JSON.stringify(wishlist));
  }, [products, orders, cart, wishlist]);

  const toggleWishlist = (product) => {
    const exists = wishlist.find(x => x._id === product._id);
    if (exists) {
      setWishlist(wishlist.filter(x => x._id !== product._id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const addToCart = (product, qty = 1) => {
    const item = cart.find(x => x.product === product._id);
    if (item) {
      setCart(cart.map(x => x.product === product._id ? { ...x, qty: x.qty + qty } : x));
    } else {
      setCart([...cart, { 
        product: product._id, 
        name: product.name, 
        image: product.images[0], 
        price: product.price, 
        qty 
      }]);
    }
  };

  const removeFromCart = (id) => setCart(cart.filter(x => x.product !== id));
  const clearCart = () => setCart([]);

  const addProduct = async (productData) => {
    try {
      await axios.post('http://localhost:5000/api/products', productData, config);
      fetchProducts();
    } catch (error) {
      setProducts([{ ...productData, _id: Date.now().toString() }, ...products]);
    }
    return { success: true };
  };

  const updateProduct = async (id, productData) => {
    try {
      await axios.put(`http://localhost:5000/api/products/${id}`, productData, config);
      fetchProducts();
    } catch (error) {
      setProducts(products.map(p => p._id === id ? { ...productData, _id: id } : p));
    }
    return { success: true };
  };

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, config);
      fetchProducts();
    } catch (error) {
      setProducts(products.filter(p => p._id !== id));
    }
    return { success: true };
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${id}/status`, { status }, config);
      fetchOrders();
    } catch (error) {
      setOrders(orders.map(o => o._id === id ? { ...o, status } : o));
    }
    return { success: true };
  };

  const addSale = async (saleData) => {
    const orderData = {
      orderItems: [{
        name: saleData.productName,
        qty: saleData.quantity,
        image: '',
        price: saleData.total / saleData.quantity,
        product: saleData.productId
      }],
      paymentMethod: 'Manual Entry',
      itemsPrice: saleData.total,
      shippingPrice: 0,
      taxPrice: 0,
      totalPrice: saleData.total,
      isPaid: true,
      paidAt: new Date().toISOString()
    };
    return createOrder(orderData);
  };

  const createOrder = async (orderData) => {
    try {
      const { data } = await axios.post('http://localhost:5000/api/orders', orderData, config);
      setOrders([data, ...orders]);
      clearCart();
      return { success: true, order: data };
    } catch (error) {
      const newOrder = { 
        ...orderData, 
        _id: 'ORDER' + Date.now(), 
        createdAt: new Date().toISOString(),
        user: { 
          _id: user._id || 'DEMO_USER_ID',
          name: user.name,
          email: user.email 
        },
        paymentMethod: orderData.paymentMethod || 'Razorpay',
        paymentResult: { id: 'pay_' + Math.random().toString(36).substring(2, 11), status: 'captured' }
      };
      setOrders([newOrder, ...orders]);
      // Reduce local stock
      const updatedProducts = products.map(p => {
        const item = orderData.orderItems.find(oi => oi.product === p._id);
        if (item) {
          const newStock = p.stock - item.qty;
          if (newStock <= 5) {
            setNotifications(prev => [{
              _id: 'NT' + Date.now() + Math.random(),
              title: 'Low Stock Alert',
              message: `${p.name} is running low (${newStock} left).`,
              isRead: false,
              createdAt: new Date().toISOString()
            }, ...prev]);
          }
          return { ...p, stock: newStock };
        }
        return p;
      });
      setProducts(updatedProducts);

      setNotifications(prev => [{
        _id: 'NT' + Date.now(),
        title: 'New Order Received',
        message: `Order #HK-${newOrder._id.slice(-6).toUpperCase()} has been placed by ${user.name}.`,
        isRead: false,
        createdAt: new Date().toISOString()
      }, ...prev]);

      clearCart();
      return { success: true, order: newOrder };
    }
  };

  return (
    <DataContext.Provider value={{ 
      products, loading, fetchProducts,
      orders, fetchOrders, sales,
      users, fetchUsers,
      cart, addToCart, removeFromCart, clearCart,
      wishlist, toggleWishlist,
      addProduct, updateProduct, deleteProduct,
      createOrder, updateOrderStatus, addSale,
      notifications, markNotificationRead, fetchNotifications,
      stats, fetchAdminStats
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
