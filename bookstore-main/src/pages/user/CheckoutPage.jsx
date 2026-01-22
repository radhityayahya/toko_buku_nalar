import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../services/dataService";
import {
  CreditCard,
  Smartphone,
  Building2,
  Wallet,
  Check,
  TicketPercent,
  Truck,
  Package,
  X,
} from "lucide-react";
import { useToast } from "../../context/ToastContext";
const CheckoutPage = () => {
  const { cart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const checkoutItems = location.state?.items || cart;
  const [paymentMethod, setPaymentMethod] = useState("qris");
  const [shippingMethod, setShippingMethod] = useState("regular");
  const [voucherCode, setVoucherCode] = useState("");
  const [isAddressMenuOpen, setIsAddressMenuOpen] = useState(false);
  const savedAddresses = [
    {
      id: 1,
      label: "Home",
      name: "John Doe",
      phone: "081234567890",
      address: "Jl. Jendral Sudirman No. 1",
      city: "Jakarta Selatan",
      state: "DKI Jakarta",
      postcode: "12190",
      isPrimary: true,
    },
    {
      id: 2,
      label: "Office",
      name: "John Doe",
      phone: "081234567890",
      address: "Jl. Asia Afrika No. 10",
      city: "Bandung",
      state: "Jawa Barat",
      postcode: "40111",
      isPrimary: false,
    },
  ];

  const [formData, setFormData] = useState({
    firstName: savedAddresses[0].name.split(" ")[0],
    lastName: savedAddresses[0].name.split(" ")[1] || "",
    email: "john@example.com", // Mock email
    phone: savedAddresses[0].phone,
    address: savedAddresses[0].address,
    state: savedAddresses[0].state,
    postcode: savedAddresses[0].postcode,
    city: savedAddresses[0].city,
    note: "",
  });

  const subtotal = checkoutItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.11;
  const shippingCost = shippingMethod === "express" ? 25000 : 15000;
  const total = subtotal + tax + shippingCost;

  if (checkoutItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FCFCFD]">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Tidak ada item untuk dibayar</h2>
          <button onClick={() => navigate("/bookstore")} className="text-primary hover:underline">
            Kembali ke Toko Buku
          </button>
        </div>
      </div>
    );
  }

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const orderId = "ORD" + Date.now();
    if (paymentMethod === "qris") {
      navigate(`/payment/qris/${orderId}`, {
        state: { order: { ...formData, total, items: checkoutItems } },
        replace: true,
      });
    } else {
      toast.info("Metode pembayaran segera hadir!");
    }
  };

  const paymentMethods = [
    { id: "bank", name: "Transfer Bank", icon: Building2 },
    { id: "credit", name: "Kartu Kredit", icon: CreditCard },
    { id: "qris", name: "QRIS", icon: Smartphone },
    { id: "paypal", name: "Paypal", icon: Wallet },
  ];

  const shippingOptions = [
    { id: "regular", name: "Pengiriman Reguler", desc: "3-5 Hari Kerja", price: 15000 },
    { id: "express", name: "Pengiriman Kilat", desc: "1-2 Hari Kerja", price: 25000 },
  ];

  return (
    <div className="bg-[#FCFCFD] min-h-screen overflow-x-hidden">
      <div className="container mx-auto max-w-[1400px] px-4 md:px-6 py-4 md:py-8">
        <div className="text-sm text-gray mb-6 md:mb-8">
          <span>Beranda / Checkout</span>
        </div>
        <div
          className="mb-8 md:mb-12 overflow-x-auto pb-10 md:pb-0"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
          <div className="flex items-center justify-center max-w-4xl mx-auto min-w-[320px]">
            {[
              { step: 1, label: "Ringkasan", active: true, completed: true },
              { step: 2, label: "Checkout", active: true, completed: false },
              { step: 3, label: "Pembayaran", active: false, completed: false },
              { step: 4, label: "Pengiriman", active: false, completed: false },
            ].map((item, index, arr) => (
              <div key={item.step} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center relative">
                  <div
                    className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold z-10 transition-colors text-xs md:text-base ${
                      item.active || item.completed ? "bg-primary text-white" : "bg-gray-200 text-gray"
                    }`}>
                    {item.completed ? (
                      <Check size={16} className="md:w-[20px] md:h-[20px]" />
                    ) : (
                      item.step
                    )}
                  </div>
                  <span
                    className={`text-[10px] md:text-sm font-medium mt-2 absolute -bottom-6 w-24 md:w-32 text-center leading-tight ${
                      item.active ? "text-primary" : "text-gray"
                    }`}>
                    {item.label}
                  </span>
                </div>
                {index < arr.length - 1 && (
                  <div
                    className={`h-1 w-full mx-1 md:mx-2 rounded-full ${
                      item.completed ? "bg-primary" : "bg-gray-200"
                    }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>
        <form onSubmit={handleSubmit} className="mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="col-span-1 lg:col-span-8 space-y-8">
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">
                      1
                    </span>
                    Alamat Pengiriman
                  </h2>
                  <button
                    type="button"
                    onClick={() => setIsAddressMenuOpen(!isAddressMenuOpen)}
                    className="text-sm font-bold text-primary hover:underline">
                    Ganti Alamat
                  </button>
                </div>

                {/* Selected Address Display */}
                <div className="relative">
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-bold text-dark">
                        {formData.firstName} {formData.lastName}
                      </span>
                      <span className="text-gray-400">|</span>
                      <span className="text-gray-600">{formData.phone}</span>
                      {savedAddresses.find((a) => a.address === formData.address)?.isPrimary && (
                        <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                          Utama
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-1">{formData.address}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {formData.city}, {formData.state}, {formData.postcode}
                    </p>
                  </div>

                  {/* Address Selection Dropdown */}
                  {isAddressMenuOpen && (
                    <div className="absolute right-0 top-12 w-full md:w-96 bg-white shadow-2xl rounded-2xl border border-gray-100 p-3 z-30 animate-fade-in-up">
                      <div className="flex justify-between items-center px-2 mb-2">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                          Pilih Alamat Lain
                        </p>
                        <button
                          type="button"
                          onClick={() => setIsAddressMenuOpen(false)}
                          className="text-gray-400 hover:text-dark">
                          <X size={16} />
                        </button>
                      </div>
                      <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
                        {savedAddresses.map((addr) => (
                          <button
                            key={addr.id}
                            type="button"
                            onClick={() => {
                              setFormData({
                                ...formData,
                                firstName: addr.name.split(" ")[0],
                                lastName: addr.name.split(" ")[1] || "",
                                phone: addr.phone,
                                address: addr.address,
                                city: addr.city,
                                state: addr.state,
                                postcode: addr.postcode,
                              });
                              setIsAddressMenuOpen(false);
                            }}
                            className={`w-full text-left p-3 hover:bg-gray-50 rounded-xl border transition-all ${
                              formData.address === addr.address
                                ? "border-primary bg-primary/5"
                                : "border-transparent hover:border-gray-200"
                            }`}>
                            <div className="flex justify-between items-center mb-1">
                              <span
                                className={`font-bold transition-colors ${formData.address === addr.address ? "text-primary" : "text-dark"}`}>
                                {addr.label}
                              </span>
                              {addr.isPrimary && (
                                <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-bold">
                                  Utama
                                </span>
                              )}
                            </div>
                            <span className="text-gray-500 text-xs block leading-relaxed mb-1">
                              {addr.author} {addr.phone}
                            </span>
                            <span className="text-gray-500 text-xs block leading-relaxed">
                              {addr.address}, {addr.city}, {addr.postcode}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">
                    2
                  </span>
                  Tinjau Pesanan
                </h2>
                <div className="space-y-4">
                  {checkoutItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 p-4 border border-gray-100 rounded-xl bg-gray-50 hover:bg-white hover:shadow-sm transition-all">
                      <div className="w-16 h-20 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                        <div className="w-full h-full bg-gray-300"></div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-dark">{item.title}</h4>
                        <p className="text-xs text-gray mb-2">{item.category}</p>
                        <div className="flex justify-between items-end">
                          <span className="text-sm font-medium">Qty: {item.quantity}</span>
                          <span className="font-bold text-primary">{formatCurrency(item.price)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">
                    3
                  </span>
                  Informasi Pengiriman
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {shippingOptions.map((option) => (
                    <label
                      key={option.id}
                      className={`cursor-pointer border-2 rounded-xl p-4 flex items-start gap-3 transition-all ${
                        shippingMethod === option.id
                          ? "border-primary bg-primary/5"
                          : "border-gray-100 hover:border-gray-200"
                      }`}>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-1 flex-shrink-0 ${
                          shippingMethod === option.id ? "border-primary" : "border-gray-300"
                        }`}>
                        {shippingMethod === option.id && (
                          <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
                        )}
                      </div>
                      <input
                        type="radio"
                        name="shipping"
                        className="hidden"
                        checked={shippingMethod === option.id}
                        onChange={() => setShippingMethod(option.id)}
                      />
                      <div>
                        <div className="font-bold text-dark flex items-center gap-2">
                          {option.name} <Truck size={16} className="text-gray" />
                        </div>
                        <p className="text-xs text-gray mt-1">{option.desc}</p>
                        <p className="text-sm font-bold text-primary mt-2">
                          {formatCurrency(option.price)}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-span-1 lg:col-span-4 space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                <h3 className="font-bold text-lg mb-4">Metode Pembayaran</h3>
                <div className="space-y-3 mb-6">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`w-full p-4 rounded-xl border flex items-center gap-4 transition-all ${
                          paymentMethod === method.id
                            ? "border-primary bg-primary/5 ring-1 ring-primary"
                            : "border-gray-200 hover:border-gray-300"
                        }`}>
                        <div
                          className={`p-2 rounded-lg ${
                            paymentMethod === method.id ? "bg-white" : "bg-gray-100"
                          }`}>
                          <Icon
                            size={24}
                            className={paymentMethod === method.id ? "text-primary" : "text-gray"}
                          />
                        </div>
                        <span
                          className={`font-medium ${
                            paymentMethod === method.id ? "text-primary" : "text-dark"
                          }`}>
                          {method.name}
                        </span>
                        {paymentMethod === method.id && (
                          <Check size={18} className="ml-auto text-primary" />
                        )}
                      </button>
                    );
                  })}
                </div>
                <div className="mb-6">
                  <label className="block text-xs font-bold text-gray uppercase mb-2">
                    Kode Voucher
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <TicketPercent
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray"
                        size={18}
                      />
                      <input
                        type="text"
                        placeholder="Masukkan kode"
                        value={voucherCode}
                        onChange={(e) => setVoucherCode(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary text-sm font-medium"
                      />
                    </div>
                    <button
                      type="button"
                      className="px-4 py-2 bg-dark text-white rounded-xl text-xs font-bold hover:bg-opacity-90 transition">
                      GUNAKAN
                    </button>
                  </div>
                </div>
                <div className="space-y-3 pt-6 border-t border-gray-100 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray">Subtotal</span>
                    <span className="font-medium">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray">Pajak (11%)</span>
                    <span className="font-medium">{formatCurrency(tax)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray">Pengiriman</span>
                    <span className="font-medium">{formatCurrency(shippingCost)}</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 mt-3 border-t border-gray-100">
                    <span className="text-lg font-bold">Total</span>
                    <span className="text-2xl font-bold text-primary">{formatCurrency(total)}</span>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-opacity-90 hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-[0.98]">
                  BUAT PESANAN
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
export default CheckoutPage;
