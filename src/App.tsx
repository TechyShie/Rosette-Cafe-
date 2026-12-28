
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import CartDrawer from './components/CartDrawer';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import ReservationModal from './components/ReservationModal';
import ScrollManager from './components/ScrollManager';
import { CartProvider } from './context/CartContext';
import { ReservationProvider } from './context/ReservationContext';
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
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <LoadingScreen />
      <CartProvider>
        <ReservationProvider>
          <ScrollManager />
          <CartDrawer />
          <ReservationModal />

          <Routes>
            <Route path="/" element={<Home />} />

            <Route element={<PageLayout />}>
              <Route path="/menu" element={<Menu />} />
            </Route>

            <Route path="/our-story" element={<OurStory />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ReservationProvider>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
