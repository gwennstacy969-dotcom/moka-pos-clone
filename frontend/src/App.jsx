import { useState, useEffect } from 'react'
import Header from './components/Header'
import MenuSection from './components/MenuSection'
import OrderSidebar from './components/OrderSidebar'
import ProfileModal from './components/ProfileModal'
import PaymentModal from './components/PaymentModal'
import SettingsModal from './components/SettingsModal'
import AdminMenuModal from './components/AdminMenuModal'
import AdminReportModal from './components/AdminReportModal'
import AdminUserModal from './components/AdminUserModal'
import api from './utils/api'

import './index.css'
import './components/modal-styles.css'

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null); 
  
  // Global App States from DB
  const [menus, setMenus] = useState([]);

  // Modals state
  const [activeModal, setActiveModal] = useState(null); 

  const closeModal = () => setActiveModal(null);

  useEffect(() => {
    // Attempt auto-login if token exists
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Fetch data only if logged in
  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    try {
      const menusRes = await api.get('/menus');
      
      // Fix image urls
      const fixedMenus = menusRes.data.map(m => ({
        ...m,
        image: m.image_url ? `http://localhost:5000${m.image_url}` : null,
        price: parseFloat(m.price)
      }));

      setMenus(fixedMenus);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    }
  };

  const handleLoginSubmit = async (loginData) => {
    try {
      const { role, name, password } = loginData;
      const res = await api.post('/login', { username: name, role, password });
      
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      setUser(res.data.user);
      setCart([]); // Clear cart on login
      closeModal();
    } catch (error) {
      alert('Login gagal. Periksa username/password.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setMenus([]);
    setCart([]); // Clear cart on logout
    closeModal();
  };

  const addToCart = (product) => {
    if (!user) {
      alert("Harap Login Kasir terlebih dahulu sebelum menerima pesanan.");
      setActiveModal('profile');
      return;
    }
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const updateQuantity = (id, delta) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === id) {
          return { ...item, qty: item.qty + delta };
        }
        return item;
      }).filter(item => item.qty > 0);
    });
  };

  const handlePaymentComplete = async (paymentMethod) => {
    try {
      if (!cart || cart.length === 0) return;
      
      // Make sure each item has valid values
      const validCart = cart.map(item => ({
        id: item.id,
        qty: item.qty,
        price: item.price
      }));

      await api.post('/checkout', {
        cart: validCart,
        subtotal: totalBeforeDiscount,
        grand_total: totalBeforeDiscount, // No discount logic
        payment_method: paymentMethod || 'Cash'
      });
      
      setCart([]);
      closeModal();
      alert('Pembayaran Berhasil! Transaksi telah tersimpan ke database.');
    } catch (error) {
      console.error('Checkout failed', error);
      alert('Gagal memproses pembayaran.');
    }
  };

  const totalBeforeDiscount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div className="app-container">
      <Header 
        user={user}
        onOpenProfile={() => setActiveModal('profile')}
        onOpenSettings={() => setActiveModal('settings')}
      />
      
      <div className="main-content">
        <MenuSection menus={menus} onAddToCart={addToCart} />
        <OrderSidebar 
          cart={cart} 
          onUpdateQuantity={updateQuantity} 
          onOpenPayment={() => setActiveModal('payment')}
        />
      </div>

      {/* Basic Modals */}
      <ProfileModal 
        isOpen={activeModal === 'profile'} 
        onClose={closeModal}
        user={user}
        onLogin={handleLoginSubmit}
        onLogout={handleLogout}
      />
      <PaymentModal 
        isOpen={activeModal === 'payment'} 
        onClose={closeModal}
        cart={cart}
        total={totalBeforeDiscount}
        onComplete={(method) => handlePaymentComplete(method)}
      />
      <SettingsModal 
        isOpen={activeModal === 'settings'} 
        onClose={closeModal}
        user={user}
        onOpenAdminMenu={() => setActiveModal('admin-menu')}
        onOpenAdminReport={() => setActiveModal('admin-report')}
        onOpenAdminUser={() => setActiveModal('admin-user')}
      />

      {/* Admin Modals */}
      {user && user.role === 'admin' && (
        <>
          <AdminMenuModal 
            isOpen={activeModal === 'admin-menu'} 
            onClose={closeModal}
            onRefresh={fetchData}
            menus={menus}
          />
          <AdminReportModal 
            isOpen={activeModal === 'admin-report'} 
            onClose={closeModal}
            menus={menus}
          />
          <AdminUserModal 
            isOpen={activeModal === 'admin-user'} 
            onClose={closeModal}
          />
        </>
      )}
    </div>
  )
}

export default App

