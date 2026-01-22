import React, { useState, useRef, useEffect } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Settings,
  LogOut,
  Search,
  Bell,
  Book,
  ShoppingCart,
  Users,
  Ticket,
  Image as ImageIcon,
  MessageSquare,
  Sliders,
  User,
  ChevronDown,
  Menu,
} from "lucide-react";
import UserFormModal from "../components/admin/UserFormModal";
import { useToast } from "../context/ToastContext";
import logo from "../assets/logo.svg";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false); // Mobile state
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Close sidebar on route change (mobile only)
  useEffect(() => {
    setIsMobileSidebarOpen(false);
  }, [navigate]);

  // Dummy Current User
  const [currentUser, setCurrentUser] = useState({
    id: 999,
    name: "John Doe",
    email: "john.doe@nalar.com",
    role: "admin",
    status: "Active",
    phone: "+62 812 3456 7890",
    address: "Jakarta, Indonesia",
    avatar: "https://ui-avatars.com/api/?name=John+Doe&background=0D8ABC&color=fff",
  });

  const notifications = [
    {
      id: 1,
      title: "New Order #1234",
      message: "Ahmad just placed an order",
      time: "2 min ago",
      unread: true,
    },
    {
      id: 2,
      title: "Stock Alert",
      message: "Atomic Habits is running low",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: 3,
      title: "New User",
      message: "Siti registered an account",
      time: "2 hours ago",
      unread: false,
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const handleEditProfile = () => {
    setIsProfileOpen(false);
    setIsEditProfileOpen(true);
  };

  const handleSaveProfile = (updatedData) => {
    setCurrentUser({ ...currentUser, ...updatedData });
    toast.success("Profile updated successfully!");
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-white border-r border-gray-100 transition-all duration-300 ease-in-out flex flex-col
          ${isSidebarOpen ? "lg:w-80" : "lg:w-24"}
          ${isMobileSidebarOpen ? "translate-x-0 w-80" : "-translate-x-full lg:translate-x-0"}
        `}>
        {/* Logo */}
        <div className="h-20 lg:h-24 flex items-center justify-center border-b border-gray-50 lg:border-transparent relative">
          {/* Close button for mobile */}
          <button
            onClick={() => setIsMobileSidebarOpen(false)}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 lg:hidden">
            <LogOut size={20} className="rotate-180" />
          </button>

          <div className="flex items-center justify-center w-full">
            <img
              src={logo}
              alt="Nalar Logo"
              className={`object-contain transition-all duration-300 ${
                isSidebarOpen ? "h-12 lg:h-16 w-auto" : "h-10 w-10"
              }`}
            />
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar">
          <NavSection title="Utama" isOpen={isSidebarOpen}>
            <NavItem to="/admin" icon={LayoutDashboard} label="Dashboard" isOpen={isSidebarOpen} end />
            <NavItem to="/admin/products" icon={Book} label="Manajemen Produk" isOpen={isSidebarOpen} />
            <NavItem
              to="/admin/orders"
              icon={ShoppingCart}
              label="Manajemen Pesanan"
              isOpen={isSidebarOpen}
              badge="12"
            />
            <NavItem to="/admin/users" icon={Users} label="Manajemen Pengguna" isOpen={isSidebarOpen} />
          </NavSection>

          <NavSection title="Riwayat & Transaksi" isOpen={isSidebarOpen} className="mt-8">
            <NavItem to="/admin/invoices" icon={Ticket} label="Invoice Digital" isOpen={isSidebarOpen} />
          </NavSection>

          <NavSection title="Pemasaran & Konten" isOpen={isSidebarOpen} className="mt-8">
            <NavItem to="/admin/vouchers" icon={Ticket} label="Voucher & Promo" isOpen={isSidebarOpen} />
            <NavItem to="/admin/cms" icon={ImageIcon} label="Carousel / CMS" isOpen={isSidebarOpen} />
            <NavItem to="/admin/messages" icon={MessageSquare} label="Pesan" isOpen={isSidebarOpen} />
          </NavSection>

          <NavSection title="Sistem" isOpen={isSidebarOpen} className="mt-8">
            <NavItem
              to="/admin/settings"
              icon={Sliders}
              label="Pengaturan Toko"
              isOpen={isSidebarOpen}
            />
          </NavSection>
        </div>
      </aside>

      {/* Main Content */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 min-h-screen
          ${isSidebarOpen ? "lg:ml-80" : "lg:ml-24"}
        `}>
        {/* Header */}
        <header className="h-16 lg:h-24 bg-white/80 backdrop-blur-md sticky top-0 z-30 px-4 lg:px-8 flex items-center justify-between border-b border-gray-100">
          <div className="flex items-center gap-4">
            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
              onClick={() => setIsMobileSidebarOpen(true)}>
              <Menu size={24} />
            </button>

            <div>
              <h1 className="text-xl lg:text-3xl font-bold text-gray-800">Dashboard</h1>
              <p className="text-gray-400 text-base hidden md:block">Mari cek update hari ini</p>
            </div>
          </div>

          <div className="flex items-center gap-4 lg:gap-8">
            {/* Search */}
            <div className="relative hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari..."
                className="pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-base focus:outline-none focus:ring-2 focus:ring-purple-500/20 w-80 shadow-sm"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                ⌘ K
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 lg:gap-4 relative" ref={notifRef}>
              <IconButton
                icon={Bell}
                hasNotification
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              />

              {/* Notifications Dropdown */}
              {isNotificationsOpen && (
                <div className="absolute top-full right-0 mt-4 w-72 lg:w-80 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 animate-fade-in z-50 cursor-default">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900">Notifikasi</h3>
                    <span className="text-xs text-purple-600 font-bold cursor-pointer hover:underline">
                      Tandai sudah dibaca
                    </span>
                  </div>
                  <div className="space-y-3">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-3 rounded-xl flex gap-3 ${
                          notif.unread ? "bg-purple-50/50" : "bg-white hover:bg-gray-50"
                        }`}>
                        <div
                          className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                            notif.unread ? "bg-purple-500" : "bg-gray-300"
                          }`}></div>
                        <div>
                          <p className="text-sm font-bold text-gray-800 mb-0.5">{notif.title}</p>
                          <p className="text-xs text-gray-500 mb-1">{notif.message}</p>
                          <p className="text-[10px] text-gray-400">{notif.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-50 text-center">
                    <button className="text-xs font-bold text-gray-500 hover:text-purple-600">
                      Lihat Semua Notifikasi
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="h-8 lg:h-10 w-[1px] bg-gray-200 mx-1 lg:mx-2"></div>

            {/* Profile Dropdown */}
            <div className="relative" ref={profileRef}>
              <div
                className="flex items-center gap-2 lg:gap-4 cursor-pointer group select-none"
                onClick={() => setIsProfileOpen(!isProfileOpen)}>
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-2xl bg-gray-200 overflow-hidden group-hover:ring-2 group-hover:ring-purple-500 transition-all">
                  <img src={currentUser.avatar} alt="Profile" className="w-full h-full object-cover" />
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-base font-bold text-gray-800 group-hover:text-purple-600 transition-colors">
                    {currentUser.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {currentUser.role === "admin" ? "Super Admin" : currentUser.role}
                  </p>
                </div>
                <ChevronDown
                  size={16}
                  className={`text-gray-400 transition-transform ${isProfileOpen ? "rotate-180" : ""}`}
                />
              </div>

              {/* Profile Dropdown Menu */}
              {isProfileOpen && (
                <div className="absolute top-full right-0 mt-4 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden animate-fade-in z-50">
                  <div className="p-4 border-b border-gray-50">
                    <p className="text-sm font-bold text-gray-900">{currentUser.name}</p>
                    <p className="text-xs text-gray-500 truncate">{currentUser.email}</p>
                  </div>
                  <div className="p-2">
                    <button
                      onClick={handleEditProfile}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors text-left">
                      <User size={16} /> Profil Saya (Edit)
                    </button>
                  </div>
                  <div className="p-2 border-t border-gray-50">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors text-left">
                      <LogOut size={16} /> Keluar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-8 pb-20 lg:pb-12 w-full max-w-[100vw]">
          <Outlet />
        </main>
      </div>

      {/* Edit Profile Modal */}
      <UserFormModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        onSubmit={handleSaveProfile}
        initialData={currentUser}
      />
    </div>
  );
};

// Helper Components
const NavSection = ({ title, children, isOpen, className = "" }) => (
  <div className={className}>
    {isOpen && (
      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-4">{title}</h3>
    )}
    <div className="flex flex-col gap-2">{children}</div>
  </div>
);

const NavItem = ({ to, icon: Icon, label, isOpen, badge, end }) => (
  <NavLink
    to={to}
    end={end}
    className={({ isActive }) => `
            flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 group
            ${
              isActive
                ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
            }
        `}>
    <Icon className={`w-6 h-6 ${!isOpen && "mx-auto"}`} strokeWidth={2} />
    {isOpen && (
      <div className="flex-1 flex items-center justify-between">
        <span className="text-base font-medium">{label}</span>
        {badge && (
          <span className="bg-purple-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            {badge}
          </span>
        )}
      </div>
    )}
  </NavLink>
);

const IconButton = ({ icon: Icon, hasNotification, onClick }) => (
  <button
    onClick={onClick}
    className="w-12 h-12 rounded-2xl border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-purple-600 transition-colors relative shadow-sm cursor-pointer">
    <Icon className="w-6 h-6" strokeWidth={2} />
    {hasNotification && (
      <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
    )}
  </button>
);

export default AdminLayout;
