import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ScrollManager from './components/ScrollManager';
import { CartProvider } from './context/CartContext';
import Home from './pages/Home';
import Menu from './pages/Menu';
import OurStory from './pages/OurStory';
import './App.css';

function PageLayout() {
  return (
    <>
      <Navbar variant="solid" />
      <main>
        <Outlet />
      </main>
      <Footer tone="cream" />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <ScrollManager />
        <CartDrawer />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route element={<PageLayout />}>
            <Route path="/menu" element={<Menu />} />
            <Route path="/our-story" element={<OurStory />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
