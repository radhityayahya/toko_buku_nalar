import { useState } from "react";
import { Search, MapPin, Truck, CheckCircle2, Package, Calendar } from "lucide-react";

const ShippingPage = () => {
  const [orderId, setOrderId] = useState("");
  const [trackingResult, setTrackingResult] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!orderId) return;

    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setTrackingResult({
        id: orderId,
        status: "Sedang Dikirim",
        estimatedDelivery: "16 Jan 2026",
        timeline: [
          {
            date: "14 Jan 2026 08:30",
            title: "Sedang Diantar Kurir",
            desc: "Kurir sedang menuju lokasi Anda",
            active: true,
          },
          {
            date: "13 Jan 2026 14:20",
            title: "Tiba di Pusat Sortir",
            desc: "Jakarta Distribution Center",
            active: true,
          },
          {
            date: "12 Jan 2026 19:45",
            title: "Paket Diambil",
            desc: "Paket telah diambil oleh kurir",
            active: true,
          },
          {
            date: "12 Jan 2026 10:00",
            title: "Pesanan Diproses",
            desc: "Penjual telah memproses pesanan Anda",
            active: true,
          },
        ],
      });
      setIsSearching(false);
    }, 1500);
  };

  return (
    <div className="bg-[#FCFCFD] min-h-screen font-sans">
      <div className="container mx-auto max-w-[800px] px-4 md:px-6 py-8 md:py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray hover:text-primary mb-6 text-sm">
          <ArrowLeft size={18} /> Kembali ke Beranda
        </Link>
        <div className="text-center mb-8 md:mb-10">
          <h1 className="text-2xl md:text-3xl font-extrabold text-dark mb-2 md:mb-3">
            Lacak Pengiriman Anda
          </h1>
          <p className="text-gray text-sm md:text-base">
            Masukkan ID Pesanan Anda (ORD...) untuk memeriksa status pengiriman
          </p>
        </div>

        {/* Search Box */}
        <div className="bg-white p-2 rounded-2xl shadow-lg border border-gray-100 flex flex-col md:flex-row items-center gap-2 md:gap-0 mb-8 md:mb-12">
          <div className="w-full md:w-12 h-10 md:h-12 flex items-center justify-center text-gray-400 hidden md:flex">
            <Package size={24} />
          </div>
          <input
            type="text"
            placeholder="Ex: ORD123456789"
            className="w-full flex-1 h-12 px-4 md:px-0 outline-none text-dark font-medium placeholder:text-gray-300 text-center md:text-left bg-gray-50 md:bg-transparent rounded-xl md:rounded-none"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
          />
          <button
            onClick={handleSearch}
            disabled={isSearching}
            className="w-full md:w-auto bg-primary text-white px-8 h-12 rounded-xl font-bold hover:bg-opacity-90 transition disabled:opacity-70">
            {isSearching ? "Mencari..." : "Lacak"}
          </button>
        </div>

        {/* Tracking Result */}
        {trackingResult && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in-up">
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-gray-100 bg-gray-50/50">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="text-sm text-gray mb-1">Order ID</div>
                  <div className="font-mono font-bold text-lg md:text-xl text-dark">
                    #{trackingResult.id}
                  </div>
                </div>
                <div className="text-left md:text-right">
                  <div className="text-sm text-gray mb-1">Estimasi Pengiriman</div>
                  <div className="font-bold text-primary flex items-center md:justify-end gap-2 text-sm md:text-base">
                    <Calendar size={16} /> {trackingResult.estimatedDelivery}
                  </div>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Truck size={20} className="md:w-6 md:h-6" />
                </div>
                <div>
                  <div className="font-bold text-base md:text-lg text-green-600">
                    {trackingResult.status}
                  </div>
                  <p className="text-xs md:text-sm text-gray">Paket Anda sedang dalam perjalanan</p>
                </div>
              </div>

              {/* Timeline */}
              <div className="relative pl-0 md:pl-4 space-y-8 border-l-2 border-dashed border-gray-200 ml-2 md:ml-4">
                {trackingResult.timeline.map((event, index) => (
                  <div key={index} className="relative pl-6 md:pl-8">
                    {/* Dot */}
                    <div
                      className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 ${
                        index === 0
                          ? "bg-primary border-primary ring-4 ring-primary/20"
                          : "bg-white border-gray-300"
                      }`}></div>

                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                      <div>
                        <h4
                          className={`font-bold text-sm ${index === 0 ? "text-dark" : "text-gray-500"}`}>
                          {event.title}
                        </h4>
                        <p className="text-xs text-gray mt-1 leading-relaxed">{event.desc}</p>
                      </div>
                      <span className="text-[10px] md:text-xs font-medium text-gray-400 whitespace-nowrap bg-gray-50 px-2 py-1 rounded-md mt-2 sm:mt-0 w-fit">
                        {event.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShippingPage;
