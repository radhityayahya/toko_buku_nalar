import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { formatCurrency } from "../../services/dataService";
import { useCart } from "../../context/CartContext";
import {
  ArrowRight,
  ShoppingCart,
  Zap,
  ShieldCheck,
  ThumbsUp,
  Star,
  ChevronLeft,
  ChevronRight,
  Heart,
  Menu,
} from "lucide-react";
import BookCard from "../../components/common/BookCard";

const HomePage = () => {
  const { addToCart } = useCart();
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselSlides = [
    {
      badge: "Kembali ke Sekolah",
      title: "Special 50% Off",
      subtitle: "untuk komunitas pelajar kami",
      description:
        "Temukan buku-buku terbaik untuk menunjang kegiatan belajarmu dengan harga terjangkau.",
      bgColor: "#F2F1FF",
      accentColor: "#FF974A",
    },
    {
      badge: "Pekan Terlaris",
      title: "Buy 2 Get 1 Free",
      subtitle: "untuk semua buku fiksi",
      description: "Dapatkan buku gratis untuk setiap pembelian 2 buku fiksi pilihan. Promo terbatas!",
      bgColor: "#FFF4E6",
      accentColor: "#4A90E2",
    },
    {
      badge: "New Arrival",
      title: "Buku Baru Diskon 30%",
      subtitle: "rilis terbaru bulan ini",
      description:
        "Jangan lewatkan koleksi buku terbaru dengan diskon spesial hingga 30% untuk pembaca setia.",
      bgColor: "#E8F5E9",
      accentColor: "#E91E63",
    },
  ];

  const [books, setBooks] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [booksData, testimonialsData] = await Promise.all([
          import("../../services/dataService").then(module => module.getBooks()),
          import("../../services/dataService").then(module => module.getTestimonials())
        ]);
        setBooks(booksData);
        setTestimonials(testimonialsData);
      } catch (error) {
        console.error("Failed to fetch data", error);
      }
    };
    fetchData();

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length);
  };

  const currentPromo = carouselSlides[currentSlide];
  const bestSeller = books.find((b) => b.title === "Laskar Pelangi");
  const specialOffers = books.slice(0, 12);
  const flashSaleBooks = books.slice(4, 9);
  const booksOnSale = books; // Show all available books (paginated in real scenario, but slicing here)
  const featuredBooks = books.slice(0, 6);

  const handleAddToCart = (e, book) => {
    e.preventDefault();
    addToCart({ ...book, quantity: 1 });
  };

  return (
    <div className="bg-[#FCFCFD] font-sans overflow-x-hidden">
      <div className="container mx-auto max-w-[1600px] px-4 md:px-6">
        {/* --- HERO SECTION --- */}
        <section
          className="relative rounded-[20px] lg:rounded-[32px] p-6 lg:pt-12 lg:pb-12 lg:px-12 overflow-hidden mt-4 lg:mt-6 mb-8 lg:mb-12 hover:shadow-lg transition-all duration-500 h-[220px] lg:h-auto flex items-center"
          style={{ backgroundColor: currentPromo.bgColor }}>
          <div
            className="absolute right-0 top-0 w-[40%] lg:w-[45%] h-full rounded-l-full lg:rounded-l-full transform translate-x-1/3 lg:translate-x-1/3 transition-all duration-1000 ease-out hover:translate-x-0 md:hover:translate-x-1/4 opacity-100"
            style={{ backgroundColor: currentPromo.accentColor }}></div>

          <div className="relative z-10 w-full grid grid-cols-12 gap-4 lg:gap-8 items-center">
            <div className="col-span-8 lg:col-span-7 animate-fade-in-up text-left">
              <div className="inline-block px-3 py-1 lg:px-4 lg:py-1.5 bg-white rounded-full text-primary font-bold text-[8px] lg:text-[11px] tracking-[0.1em] uppercase mb-2 lg:mb-6 shadow-sm">
                {currentPromo.badge}
              </div>
              <h1 className="text-xl lg:text-[56px] font-extrabold text-[#11142D] leading-[1.1] mb-2 lg:mb-4 tracking-tight line-clamp-2 lg:line-clamp-none">
                {currentPromo.title}
              </h1>
              <p className="text-xs lg:text-xl font-medium text-[#11142D] mb-3 lg:mb-6 line-clamp-1 lg:line-clamp-none">
                {currentPromo.subtitle}
              </p>
              <p className="hidden lg:block text-sm md:text-[15px] text-gray leading-relaxed max-w-md mb-8 mx-auto lg:mx-0">
                {currentPromo.description}
              </p>
              <div className="flex flex-row gap-2 lg:gap-4 mb-0 lg:mb-12 justify-start">
                <Link
                  to="/bookstore"
                  className="bg-primary text-white px-4 py-2 lg:px-8 lg:py-4 rounded-lg lg:rounded-xl font-bold text-[10px] lg:text-[15px] hover:bg-opacity-90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/30 flex items-center justify-center gap-1 lg:gap-2">
                  Lihat Promo <ArrowRight size={12} className="lg:w-[18px] lg:h-[18px]" />
                </Link>
              </div>
              <div className="flex gap-1.5 lg:gap-2.5 justify-start mt-4 lg:mt-0">
                {carouselSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-1.5 lg:h-2.5 rounded-full transition-all duration-300 ${index === currentSlide
                      ? "w-4 lg:w-8 bg-primary"
                      : "w-1.5 lg:w-2.5 bg-primary/30 hover:bg-primary/50"
                      }`}
                  />
                ))}
              </div>
            </div>

            <div className="col-span-4 lg:col-span-5 relative flex justify-end pr-0 lg:pr-8">
              {/* Mobile Image Placeholder/Icon */}
              <div className="lg:hidden w-24 h-24 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <Star size={32} className="text-primary animate-pulse" />
                </div>
              </div>

              <div className="hidden lg:block relative bg-[#969696]/90 backdrop-blur-sm rounded-[28px] p-6 w-[280px] text-white text-center shadow-2xl transform transition-transform hover:-translate-y-2 hover:rotate-1 duration-500">
                <h3 className="text-2xl font-bold mb-0.5">Terlaris</h3>
                <p className="text-[11px] opacity-70 mb-5">Berdasarkan Penjualan Minggu ini</p>

                <div className="bg-gray-300 rounded-2xl w-full h-[280px] mb-5 mx-auto border-[3px] border-white/20 shadow-inner overflow-hidden relative group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  {/* Visual placeholder since we don't have real images for all, use a color block that changes */}
                  <div className="w-full h-full bg-gradient-to-br from-orange-400 to-red-500 opacity-80"></div>
                </div>

                <h4 className="text-lg font-bold mb-1 truncate px-2">
                  {bestSeller?.title || "Laskar Pelangi"}
                </h4>
                <div className="text-[10px] uppercase tracking-wider opacity-60 mb-5 truncate px-2">
                  {Array.isArray(bestSeller?.tags) ? bestSeller.tags.join(" • ") : (bestSeller?.tags || "Novel, Inspiratif")}
                </div>

                <div className="bg-white text-dark rounded-xl py-2.5 px-5 inline-flex items-center gap-3 font-bold shadow-lg text-sm group cursor-pointer hover:bg-gray-50 transition">
                  <span className="text-gray line-through text-xs">
                    {formatCurrency(bestSeller?.originalPrice || 125000)}
                  </span>
                  <span className="text-lg text-primary">
                    {formatCurrency(bestSeller?.price || 89000)}
                  </span>
                </div>

                <button
                  onClick={prevSlide}
                  className="absolute top-1/2 -left-3 md:-left-5 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 backdrop-blur-md -translate-y-1/2 transition-all hover:scale-110 shadow-lg border border-white/20">
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute top-1/2 -right-3 md:-right-5 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 backdrop-blur-md -translate-y-1/2 transition-all hover:scale-110 shadow-lg border border-white/20">
                  <ChevronRight size={22} />
                </button>
              </div>
            </div>
          </div>

          {/* Decorative Elements - Hidden on mobile for cleaner look */}
          <div className="hidden md:block absolute bottom-0 left-[30%] w-56 h-28 bg-[#D8D6FF] rounded-t-full opacity-50 blur-3xl"></div>
          <div className="hidden md:grid absolute left-16 top-16 grid-cols-3 gap-1.5 opacity-40">
            {[...Array(9)].map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"
                style={{ animationDelay: `${i * 100}ms` }}></div>
            ))}
          </div>
        </section>

        {/* --- FEATURES STRIP --- */}
        {/* --- FEATURES STRIP --- */}
        <section className="mb-10 lg:mb-20">
          {/* Mobile View: Icon Menu Style */}
          <div className="lg:hidden grid grid-cols-4 gap-4 px-2">
            {[
              {
                icon: Zap,
                color: "text-purple-600",
                bg: "bg-purple-50",
                title: "Cepat",
                fullTitle: "Pengiriman Cepat",
                desc: "Pengiriman 24 jam ke seluruh kota besar",
              },
              {
                icon: ShieldCheck,
                color: "text-blue-600",
                bg: "bg-blue-50",
                title: "Aman",
                fullTitle: "Pembayaran Aman",
                desc: "Transaksi terenkripsi dan terjamin aman",
              },
              {
                icon: ThumbsUp,
                color: "text-orange-500",
                bg: "bg-orange-50",
                title: "Original",
                fullTitle: "Kualitas Terbaik",
                desc: "Buku original langsung dari penerbit",
              },
              {
                icon: Star,
                color: "text-yellow-500",
                bg: "bg-yellow-50",
                title: "Garansi",
                fullTitle: "Garansi Pengembalian",
                desc: "30 hari garansi uang kembali",
              },
            ].map((f, i) => (
              <div key={i} className="flex flex-col items-center gap-2 text-center cursor-pointer group">
                <div
                  className={`w-12 h-12 ${f.bg} rounded-full flex items-center justify-center shadow-sm group-active:scale-95 transition-transform`}>
                  <f.icon size={20} className={`${f.color}`} />
                </div>
                <span className="text-[11px] font-medium text-gray-700 leading-tight">{f.title}</span>
              </div>
            ))}
          </div>

          {/* Desktop View: Detailed Cards */}
          <div className="hidden lg:grid grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                color: "text-purple-600",
                bg: "bg-purple-50",
                title: "Pengiriman Cepat",
                desc: "Pengiriman 24 jam ke seluruh kota besar",
              },
              {
                icon: ShieldCheck,
                color: "text-blue-600",
                bg: "bg-blue-50",
                title: "Pembayaran Aman",
                desc: "Transaksi terenkripsi dan terjamin aman",
              },
              {
                icon: ThumbsUp,
                color: "text-orange-500",
                bg: "bg-orange-50",
                title: "Kualitas Terbaik",
                desc: "Buku original langsung dari penerbit",
              },
              {
                icon: Star,
                color: "text-yellow-500",
                bg: "bg-yellow-50",
                title: "Garansi Pengembalian",
                desc: "30 hari garansi uang kembali",
              },
            ].map((f, i) => (
              <div
                key={i}
                className="flex gap-4 items-start p-4 hover:bg-white hover:shadow-lg hover:rounded-2xl transition-all duration-300 group rounded-2xl">
                <div
                  className={`w-14 h-14 ${f.bg} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <f.icon size={26} className={`${f.color}`} />
                </div>
                <div>
                  <h4 className="font-bold text-dark text-[16px] mb-2 leading-tight group-hover:text-primary transition-colors">
                    {f.title}
                  </h4>
                  <p className="text-[13px] text-gray leading-[1.6]">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- PENAWARAN SPESIAL REPLACED --- */}
        <section className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {specialOffers.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>

        {/* --- FLASH SALE --- */}
        <section className="mb-20 py-12 rounded-[40px] bg-gradient-to-b from-[#FFF5F5] to-white relative overflow-hidden">
          {/* Background Patterns */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-10 left-10 w-24 h-24 rounded-full bg-red-100 blur-2xl"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-orange-100 blur-2xl"></div>
          </div>

          <div className="relative text-center mb-12 px-4">
            <div className="inline-flex items-center gap-2 bg-red-100 text-red-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 animate-bounce">
              <Zap size={14} className="fill-current" /> Waktu Terbatas
            </div>
            <h2 className="text-3xl md:text-[42px] font-extrabold text-dark mb-4">Flash Sale</h2>
            <p className="text-gray text-[15px] mb-10 max-w-xl mx-auto">
              Kesempatan terakhir untuk mendapatkan buku-buku pilihan dengan harga super miring. Waktu
              terus berjalan!
            </p>
            <div className="flex justify-center gap-4 md:gap-8">
              {[
                { val: "02", label: "Hari" },
                { val: "05", label: "Jam" },
                { val: "42", label: "Menit" },
                { val: "19", label: "Detik" },
              ].map((t, i) => (
                <div key={i} className="text-center group cursor-default">
                  <div className="text-3xl md:text-5xl font-black text-[#FF754C] mb-1 tabular-nums group-hover:scale-110 transition-transform">
                    {t.val}
                  </div>
                  <div className="text-[10px] md:text-[11px] text-gray font-bold uppercase tracking-[0.2em] opacity-60">
                    {t.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative px-6 md:px-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8">
              {flashSaleBooks.map((book) => (
                <div key={book.id} className="text-center group relative">
                  <Link to={`/book/${book.id}`} className="block">
                    <div className="bg-white p-2 rounded-2xl shadow-sm group-hover:shadow-xl transition-all duration-300 mb-4 transform group-hover:-translate-y-2">
                      <div className="bg-gray-200 rounded-xl aspect-[2/3] overflow-hidden relative">
                        {/* Placeholder for image */}
                        <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow">
                          HOT
                        </div>
                      </div>
                    </div>
                    <h4 className="font-bold text-dark text-[14px] md:text-[15px] mb-1 truncate group-hover:text-primary transition-colors">
                      {book.title}
                    </h4>
                    <div className="text-[11px] text-gray uppercase mb-3 tracking-wide font-medium">
                      {book.category}
                    </div>
                    <div className="flex flex-col md:flex-row justify-center gap-1 md:gap-2 items-center md:items-baseline">
                      <span className="font-bold text-lg md:text-xl text-primary">
                        {formatCurrency(book.price)}
                      </span>
                      <span className="text-[10px] md:text-xs text-gray line-through decoration-red-500/50">
                        {formatCurrency(book.originalPrice)}
                      </span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- BOOKS ON SALE REPLACED --- */}
        <section className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {booksOnSale.map((book, index) => (
              <BookCard key={`${book.id}-${index}`} book={book} />
            ))}
          </div>
        </section>

        {/* --- TESTIMONIALS --- */}
        <section className="text-center mb-20">
          <h2 className="text-3xl md:text-[40px] font-bold mb-4">Pelanggan Bahagia Kami</h2>
          <p className="text-gray text-[16px] mb-12 max-w-2xl mx-auto px-4">
            Ribuan pembaca telah menemukan buku favorit mereka bersama kami. Apa kata mereka?
          </p>

          <div className="flex justify-center gap-0 mb-12 relative">
            <div className="absolute w-full h-[1px] bg-gray-100 top-1/2 -z-10"></div>
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`w-14 h-14 rounded-full bg-gray-200 border-4 border-white shadow-md hover:scale-110 transition-transform cursor-pointer ${i > 1 ? "-ml-4" : ""
                  }`}></div>
            ))}
            <div className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs border-4 border-white shadow-xl -ml-4 z-10 cursor-pointer hover:bg-primary/90">
              21k+
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`p-8 rounded-[24px] text-left transition-all duration-500 cursor-default ${i === 1
                  ? "bg-white shadow-2xl scale-100 md:scale-105 border-t-4 border-primary z-10"
                  : "bg-white/50 opacity-100 md:opacity-70 hover:opacity-100 hover:scale-100 hover:bg-white hover:shadow-lg"
                  }`}>
                <div className="mb-6 text-primary">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                  </svg>
                </div>
                <p className="text-[15px] text-dark mb-6 leading-relaxed font-medium italic">
                  "{t.text}"
                </p>

                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden ring-2 ring-gray-100">
                    <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-[15px] text-dark">{t.name}</div>
                    <div className="text-[12px] text-muted font-medium">{t.role}</div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, s) => (
                        <Star
                          key={s}
                          size={14}
                          className={
                            s < t.rating
                              ? "fill-[#FF974A] text-[#FF974A]"
                              : "fill-gray-200 text-gray-200"
                          }
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-gray font-bold">{t.rating}.0</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
