import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// Pages
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Cake from "./pages/Cake/Cake";
import Pastries from "./pages/Pastries/Pastries";
import Checkout from "./pages/Checkout/Checkout";
import TrackOrder from "./pages/TrackOrder/TrackOrder";
import MyOrders from "./pages/MyOrders/MyOrders";
import Contact from "./pages/Contact/Contact";
import Notifications from "./pages/Notifications/Notifications";
import AdminOrders from "./pages/AdminOrders/AdminOrders";
// Components
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";

// Protected Route
function ProtectedRoute({ children }) {
  const currentUser = localStorage.getItem("currentUser");

  return currentUser ? children : <Navigate to="/" />;
}

function App() {
  return (
    <BrowserRouter>

      {/* Automatically scrolls to top on page change */}
      <ScrollToTop />

      <Routes>

        {/* ======================
            AUTH ROUTES
        ====================== */}

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* ======================
            PROTECTED ROUTES
        ====================== */}

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cake"
          element={
            <ProtectedRoute>
              <Cake />
            </ProtectedRoute>
          }
        />

        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <About />
            </ProtectedRoute>
          }
        />

        {/* ======================
            FUTURE PAGES
        ====================== */}


        <Route
          path="/pastries"
          element={
            <ProtectedRoute>
              <Pastries />
            </ProtectedRoute>
          }
        />
        {/*

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
*/}
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/track-order"
          element={
            <ProtectedRoute>
              <TrackOrder />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-orders"
          element={
            <ProtectedRoute>
              <MyOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-orders"
          element={
            <ProtectedRoute>
              <AdminOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contact"
          element={
            <ProtectedRoute>
              <Contact />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />

        {/* ======================
            INVALID ROUTES
        ====================== */}

        <Route
          path="*"
          element={<Navigate to="/" />}
        />

      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={3000}
      />

    </BrowserRouter>
  );
}

export default App;