import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, Eye, EyeOff, Rocket, Apple } from "lucide-react";
import { useToast } from "../../context/ToastContext";
const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error("Password tidak cocok!");
      return;
    }
    if (!agreeTerms) {
      toast.error("Harap setujui Syarat Layanan");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Registrasi berhasil! Silakan login.");
      navigate("/login");
    }, 1500);
  };
  return (
    <div className="min-h-[125vh] bg-gradient-to-br from-[#E8F0FE] to-[#F0E8FE] relative overflow-hidden">
      <nav className="absolute top-0 left-0 w-full px-8 py-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link to="/" className="text-[#4A5FFF] font-bold">
            Beranda
          </Link>
          <Link to="#" className="hover:text-gray-900">
            Tentang
          </Link>
          <Link to="#" className="hover:text-gray-900">
            Top-up
          </Link>
          <Link to="#" className="hover:text-gray-900">
            Bantuan
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-gray-700 font-medium hover:text-gray-900">
            Masuk
          </Link>
          <Link
            to="/register"
            className="bg-white px-6 py-2 rounded-full font-bold text-gray-800 shadow-sm hover:shadow-md transition-shadow">
            Daftar
          </Link>
        </div>
      </nav>
      <div className="container mx-auto px-6 lg:px-8 min-h-[125vh] flex flex-col lg:flex-row items-center justify-start lg:justify-between pt-32 lg:pt-0">
        <div className="hidden lg:block w-1/2 pr-16 relative z-10">
          <h1 className="text-5xl lg:text-6xl font-extrabold text-[#4A5FFF] mb-4 leading-tight">
            Bergabung Dengan
            <br />
            Komunitas Kami
          </h1>
          <p className="text-gray-600 text-lg mb-12 max-w-md">
            Buat akun Anda dan mulai perjalanan membaca luar biasa Anda hari ini
          </p>
          <div className="relative w-full max-w-lg h-96 mb-8">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-200/40 to-blue-200/40 rounded-full blur-3xl"></div>
            <div className="relative z-10 flex items-center justify-center h-full">
              <div className="relative animate-float">
                <Rocket
                  size={280}
                  className="text-[#6B7FFF] transform -rotate-12"
                  strokeWidth={1.5}
                  fill="#E8F0FE"
                />
                <div className="absolute top-12 -right-12 w-20 h-20 bg-green-300 rounded-full blur-sm opacity-70 animate-pulse"></div>
                <div className="absolute -bottom-8 left-16 w-14 h-14 bg-pink-300 rounded-full blur-sm opacity-60 animate-bounce"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-1/2 max-w-md mx-auto lg:mx-0">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border-0 rounded-2xl text-gray-900 placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4A5FFF]/20 transition-all"
                placeholder="Pilih nama pengguna"
                required
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border-0 rounded-2xl text-gray-900 placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4A5FFF]/20 transition-all"
                placeholder="Masukkan alamat email Anda"
                required
              />
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border-0 rounded-2xl text-gray-900 placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4A5FFF]/20 transition-all"
                placeholder="Buat kata sandi"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border-0 rounded-2xl text-gray-900 placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4A5FFF]/20 transition-all"
                placeholder="Konfirmasi kata sandi"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <label className="flex items-start gap-3 cursor-pointer text-sm text-gray-700">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={() => setAgreeTerms(!agreeTerms)}
                className="w-4 h-4 mt-0.5 rounded border-gray-300 text-[#4A5FFF] focus:ring-[#4A5FFF]"
                required
              />
              <span>Saya menyetujui Syarat Layanan dan Kebijakan Privasi</span>
            </label>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#4A5FFF] hover:bg-[#3D4FE6] text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-500/30 transition-all mt-6 disabled:opacity-50 disabled:cursor-not-allowed">
              {isLoading ? "Membuat Akun..." : "BUAT AKUN"}
            </button>
          </form>

          <p className="text-center text-gray-600 text-sm mt-6">
            Sudah punya akun?{" "}
            <Link to="/login" className="text-[#4A5FFF] font-bold hover:underline">
              Masuk
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
export default RegisterPage;
