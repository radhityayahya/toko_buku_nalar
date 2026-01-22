import { useState, useEffect } from "react";
import { dummySettings } from "../../services/dataService";
import { Save, Store, CreditCard, Truck, Upload, CheckCircle, AlertCircle } from "lucide-react";
import { useToast } from "../../context/ToastContext";

const StoreSettingsPage = () => {
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(false);

  const toast = useToast();

  useEffect(() => {
    // Simulate loading
    setSettings(dummySettings);
  }, []);

  const handleChange = (section, key, value) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
  };

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Pengaturan berhasil disimpan!");
    }, 1000);
  };

  if (!settings) return null;

  return (
    <div className="font-sans w-full">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pengaturan Toko</h1>
          <p className="text-sm text-gray-500">Kelola detail toko, metode pembayaran, dan pengiriman.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={loading}
          className="bg-gray-900 text-white px-8 py-3 rounded-2xl font-bold text-sm shadow-lg hover:bg-black transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <Save size={18} />
          )}
          Simpan Perubahan
        </button>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Sidebar Tabs */}
        <div className="col-span-12 md:col-span-3">
          <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
            {[
              { id: "general", label: "Info Umum", icon: Store },
              { id: "payment", label: "Pembayaran", icon: CreditCard },
              { id: "shipping", label: "Pengiriman", icon: Truck },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left p-4 flex items-center gap-3 font-bold text-sm transition-all border-l-4 ${
                  activeTab === tab.id
                    ? "bg-purple-50 text-purple-700 border-purple-500"
                    : "bg-white text-gray-500 border-transparent hover:bg-gray-50 hover:text-gray-900"
                }`}>
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="col-span-12 md:col-span-9">
          {/* General Tab */}
          {activeTab === "general" && (
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm animate-fade-in">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-24 h-24 rounded-2xl bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden relative group cursor-pointer">
                  <img
                    src={settings.general.logo}
                    alt="Store Logo"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Upload className="text-white" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Logo Toko</h3>
                  <p className="text-xs text-gray-400 mb-3">Ukuran yang disarankan: 500x500px</p>
                  <button className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-50">
                    Ubah Logo
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
                    Nama Toko
                  </label>
                  <input
                    type="text"
                    value={settings.general.storeName}
                    onChange={(e) => handleChange("general", "storeName", e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:bg-white focus:border-purple-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
                    Alamat Email
                  </label>
                  <input
                    type="email"
                    value={settings.general.email}
                    onChange={(e) => handleChange("general", "email", e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:bg-white focus:border-purple-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
                    Nomor Telepon
                  </label>
                  <input
                    type="text"
                    value={settings.general.phone}
                    onChange={(e) => handleChange("general", "phone", e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:bg-white focus:border-purple-500 outline-none transition-all"
                  />
                </div>
                <div className="col-span-full">
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
                    Alamat Toko
                  </label>
                  <textarea
                    value={settings.general.address}
                    onChange={(e) => handleChange("general", "address", e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:bg-white focus:border-purple-500 outline-none transition-all h-24 resize-none"></textarea>
                </div>
              </div>
            </div>
          )}

          {/* Payment Tab */}
          {activeTab === "payment" && (
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm animate-fade-in space-y-6">
              <h3 className="font-bold text-lg text-gray-900 mb-6">Konfigurasi QRIS</h3>

              <div className="md:flex items-start gap-8">
                {/* QR Image Preview */}
                <div className="w-full md:w-64 shrink-0">
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-3">
                    Gambar Kode QR
                  </label>
                  <div className="w-full aspect-square rounded-2xl bg-gray-100 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center p-4 cursor-pointer hover:border-gray-400 hover:bg-gray-50 transition-all relative overflow-hidden group">
                    {settings.payment.qrisImage ? (
                      <>
                        <img
                          src={settings.payment.qrisImage}
                          alt="QRIS"
                          className="w-full h-full object-contain"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="bg-white p-2 rounded-full">
                            <Upload className="text-gray-900" size={20} />
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mb-3">
                          <Upload className="text-gray-400" size={20} />
                        </div>
                        <p className="text-xs font-bold text-gray-500 text-center">
                          Klik untuk unggah Gambar QR
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Controls */}
                <div className="flex-1 space-y-6 mt-6 md:mt-0">
                  <div className="p-5 rounded-2xl border border-gray-100 bg-gray-50 flex justify-between items-center px-6">
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">Aktifkan Pembayaran QRIS</h4>
                      <p className="text-xs text-gray-500">Izinkan pelanggan membayar via scan QRIS</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.payment.qris}
                        onChange={(e) => handleChange("payment", "qris", e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                    </label>
                  </div>

                  <div>
                    <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 flex gap-3 items-start">
                      <div className="bg-blue-100 p-1.5 rounded-lg shrink-0">
                        <AlertCircle size={16} className="text-blue-600" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-blue-800 mb-1">Cara kerja</p>
                        <p className="text-xs text-blue-700/80 leading-relaxed">
                          Pelanggan akan melihat kode QR ini saat checkout. Mereka perlu memindai dan
                          membayar secara manual. Anda perlu memverifikasi bukti pembayaran secara manual
                          di halaman Manajemen Pesanan.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Shipping Tab */}
          {activeTab === "shipping" && (
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm animate-fade-in space-y-6">
              <h3 className="font-bold text-lg text-gray-900 mb-6">Konfigurasi Pengiriman</h3>

              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase">
                      Tarif Pengiriman Dasar (Flat Rate)
                    </label>
                    <AlertCircle size={14} className="text-gray-400" />
                  </div>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 font-bold text-gray-400 text-sm">Rp</span>
                    <input
                      type="number"
                      value={settings.shipping.baseRate}
                      onChange={(e) =>
                        handleChange("shipping", "baseRate", parseInt(e.target.value) || 0)
                      }
                      className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm font-bold text-gray-900 focus:bg-white focus:border-purple-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">Gratis Ongkir</h4>
                      <p className="text-xs text-gray-500">
                        Aktifkan gratis ongkir jika pesanan melebihi jumlah tertentu
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.shipping.enableFreeShipping}
                        onChange={(e) =>
                          handleChange("shipping", "enableFreeShipping", e.target.checked)
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                    </label>
                  </div>

                  {settings.shipping.enableFreeShipping && (
                    <div className="relative animate-fade-in">
                      <span className="absolute left-4 top-3.5 font-bold text-gray-400 text-sm">Rp</span>
                      <input
                        type="number"
                        value={settings.shipping.freeShippingThreshold}
                        onChange={(e) =>
                          handleChange(
                            "shipping",
                            "freeShippingThreshold",
                            parseInt(e.target.value) || 0
                          )
                        }
                        className="w-full bg-white border border-purple-200 rounded-xl pl-10 pr-4 py-3 text-sm font-bold text-gray-900 focus:bg-white focus:border-purple-500 outline-none transition-all"
                      />
                      <p className="text-xs text-purple-600 mt-2 flex items-center gap-1 font-bold">
                        <CheckCircle size={12} /> Pesanan di atas jumlah ini akan mendapatkan gratis
                        ongkir
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default StoreSettingsPage;
