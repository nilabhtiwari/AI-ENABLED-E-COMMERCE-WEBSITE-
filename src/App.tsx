import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { ChatWidget } from "./components/ChatWidget";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Dashboard from "./pages/Dashboard";
import MerchantDashboard from "./pages/MerchantDashboard";
import BatteryDealers from "./pages/BatteryDealers";
import InstaQfix from "./pages/InstaQfix";
import Success from "./pages/Success";
function App() {
  return (
    <Router>
      {" "}
      <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary-500/30">
        {" "}
        <Navbar />{" "}
        <main className="flex-grow">
          {" "}
          <Routes>
            {" "}
            <Route path="/" element={<Home />} />{" "}
            <Route path="/shop" element={<Shop />} />{" "}
            <Route path="/product/:id" element={<ProductDetail />} />{" "}
            <Route path="/cart" element={<Cart />} />{" "}
            <Route path="/wishlist" element={<Wishlist />} />{" "}
            <Route path="/dashboard" element={<Dashboard />} />{" "}
            <Route path="/merchant" element={<MerchantDashboard />} />{" "}
            <Route path="/battery-dealers" element={<BatteryDealers />} />{" "}
            <Route path="/insta-qfix" element={<InstaQfix />} />{" "}
            <Route path="/success" element={<Success />} />{" "}
          </Routes>{" "}
        </main>{" "}
        <Footer /> <ChatWidget />{" "}
      </div>{" "}
    </Router>
  );
}
export default App;
