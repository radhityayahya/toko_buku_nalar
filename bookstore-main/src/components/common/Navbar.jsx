import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingCart,
  ChevronDown,
  Menu,
  X,
  Bell,
  User,
  LogOut,
  Settings,
  Home,
  Compass,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/logo.svg";

const Navbar = () => {
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Helper to check active route
  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* Mobile Top Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between shadow-sm h-16">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Nalar" className="h-8 w-auto object-contain" />
        </Link>
        <div className="relative flex-1 ml-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Cari buku..."
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-transparent focus:bg-white focus:border-primary/20 rounded-full text-sm outline-none transition-all"
          />
        </div>
      </div>

      {/* Desktop Navbar (Hidden on Mobile) */}
      <nav className="hidden lg:block bg-surface sticky top-0 z-50 shadow-sm border-b border-gray-100 font-sans">
        <div className="container mx-auto max-w-[1600px] px-6">
          <div className="flex justify-between items-center h-24">
            <Link to="/" className="flex items-center min-w-fit group z-50 relative">
              <img src={logo} alt="Nalar" className="h-10 w-auto object-contain" />
            </Link>

            <div className="flex-1 max-w-2xl px-12">
              <div className="relative group">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray group-hover:text-primary transition-colors"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Cari lebih dari 30 juta buku..."
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-base placeholder:text-gray-400 bg-gray-50/50 focus:bg-white"
                />
              </div>
            </div>

            <div className="flex items-center gap-6 min-w-fit">
              {/* Notification, Wishlist, Cart Icons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                  className="relative p-2.5 hover:bg-gray-50 rounded-xl transition-colors outline-none group">
                  <Bell
                    size={22}
                    className={`transition-all ${isNotificationOpen ? "text-primary fill-primary/10" : "text-gray-500 group-hover:text-primary"}`}
                  />
                  <span className="absolute top-2 right-2 bg-red-500 w-2 h-2 rounded-full border border-white"></span>
                  {isNotificationOpen && (
                    <div className="absolute top-full right-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-fade-in-up">
                      <div className="p-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                        <h3 className="font-bold text-dark">Notifikasi</h3>
                        <span className="text-xs text-primary font-bold cursor-pointer hover:underline">
                          Tandai sudah dibaca
                        </span>
                      </div>
                      <div className="p-8 text-center text-gray-400 text-sm">
                        Belum ada notifikasi baru
                      </div>
                    </div>
                  )}
                </button>

                <Link
                  to="/wishlist"
                  className="relative p-2.5 hover:bg-gray-50 rounded-xl transition-colors group">
                  <Heart
                    size={22}
                    className="text-gray-500 group-hover:text-red-500 transition-colors"
                  />
                  {wishlist.length > 0 && (
                    <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm">
                      {wishlist.length}
                    </span>
                  )}
                </Link>

                <Link
                  to="/cart"
                  className="relative p-2.5 hover:bg-gray-50 rounded-xl transition-colors group">
                  <ShoppingCart
                    size={22}
                    className="text-gray-500 group-hover:text-primary transition-colors"
                  />
                  {cart?.length > 0 && (
                    <span className="absolute top-1 right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm">
                      {cart.length}
                    </span>
                  )}
                </Link>
              </div>

              <div className="h-8 w-[1px] bg-gray-200 mx-2"></div>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-3 hover:bg-gray-50 p-1.5 pr-3 rounded-full transition-colors border border-transparent hover:border-gray-100">
                  <div className="w-9 h-9 bg-gradient-to-br from-primary to-purple-600 rounded-full shadow-sm"></div>
                  <div className="text-left hidden xl:block">
                    <p className="text-sm font-bold text-gray-700 leading-none">John Doe</p>
                    <p className="text-[10px] text-gray-400 font-medium">Customer</p>
                  </div>
                  <ChevronDown size={14} className="text-gray-400" />
                </button>

                {isProfileOpen && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-fade-in-up">
                    <div className="p-4 border-b border-gray-50 bg-gray-50/30">
                      <p className="font-bold text-gray-900">John Doe</p>
                      <p className="text-xs text-gray-500">john.doe@example.com</p>
                    </div>
                    <div className="p-2">
                      <Link
                        to="/profile"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-dark transition-colors">
                        <User size={18} /> Profil Saya
                      </Link>
                      <Link
                        to="/invoice"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-dark transition-colors">
                        <Settings size={18} /> Invoice Saya
                      </Link>
                    </div>
                    <div className="p-2 border-t border-gray-50">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors text-left">
                        <LogOut size={18} /> Keluar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-2 flex justify-between items-center z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] pb-safe">
        <Link
          to="/"
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${isActive("/") ? "text-primary" : "text-gray-400"}`}>
          <Home size={24} strokeWidth={isActive("/") ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        <Link
          to="/bookstore"
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${isActive("/bookstore") ? "text-primary" : "text-gray-400"}`}>
          <Compass size={24} strokeWidth={isActive("/bookstore") ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Explore</span>
        </Link>
        <Link
          to="/cart"
          className="relative flex flex-col items-center gap-1 p-2 rounded-xl transition-colors text-gray-400 group">
          <div className="relative">
            <ShoppingCart
              size={24}
              strokeWidth={2}
              className={`${cart?.length > 0 ? "text-primary" : "text-gray-400"}`}
            />
            {cart?.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm">
                {cart.length}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium">Cart</span>
        </Link>
        <Link
          to="/wishlist"
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${isActive("/wishlist") ? "text-primary" : "text-gray-400"}`}>
          <Heart size={24} strokeWidth={isActive("/wishlist") ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Wishlist</span>
        </Link>
        <Link
          to="/profile"
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${isActive("/profile") ? "text-primary" : "text-gray-400"}`}>
          <User size={24} strokeWidth={isActive("/profile") ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Profile</span>
        </Link>
      </div>
    </>
  );
};
export default Navbar;
