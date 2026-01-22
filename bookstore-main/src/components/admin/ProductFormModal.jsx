import { useState, useEffect } from "react";
import { X, Upload, Link as LinkIcon } from "lucide-react";

const ProductFormModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    price: "",
    originalPrice: "",
    stock: "",
    category: "Novel",
    image: "",
    description: "",
  });

  const [imageInputType, setImageInputType] = useState("url");

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
      // Determine if image is blob or url (simple heuristic)
      setImageInputType(initialData.image?.startsWith("blob:") ? "upload" : "url");
    } else {
      // Reset form when adding new
      setFormData({
        title: "",
        author: "",
        price: "",
        originalPrice: "",
        stock: "",
        category: "Novel",
        image: "",
        description: "",
      });
      setImageInputType("url");
    }
  }, [initialData, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setFormData({ ...formData, image: objectUrl });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: Number(formData.price),
      originalPrice: Number(formData.originalPrice),
      stock: Number(formData.stock),
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">
            {initialData ? "Edit Produk" : "Tambah Produk Baru"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Judul</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                placeholder="Masukkan judul buku"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Penulis</label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                placeholder="Masukkan nama penulis"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Harga (Rp)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                placeholder="0"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Harga Asli (Dicoret)</label>
              <input
                type="number"
                name="originalPrice"
                value={formData.originalPrice}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                placeholder="0 (Opsional)"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Stok</label>
              <input
                type="number"
                name="stock"
                value={formData.stock || 100} // Default stock
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                placeholder="Jumlah stok"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Kategori</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all">
                <option value="Novel">Novel</option>
                <option value="Komik">Komik</option>
                <option value="Self-Development">Self-Development</option>
                <option value="Bisnis">Bisnis</option>
                <option value="Teknologi">Teknologi</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-semibold text-gray-700">Gambar Produk</label>

            {/* Image Input Type Toggle */}
            <div className="flex bg-gray-50 p-1 rounded-xl w-fit">
              <button
                type="button"
                onClick={() => setImageInputType("upload")}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-2 transition-all ${
                  imageInputType === "upload"
                    ? "bg-white shadow text-purple-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}>
                <Upload size={14} /> Unggah
              </button>
              <button
                type="button"
                onClick={() => setImageInputType("url")}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-2 transition-all ${
                  imageInputType === "url"
                    ? "bg-white shadow text-purple-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}>
                <LinkIcon size={14} /> URL
              </button>
            </div>

            {imageInputType === "upload" ? (
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:border-purple-400 hover:bg-purple-50/30 transition-all cursor-pointer group relative">
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={handleFileChange}
                  accept="image/*"
                />
                <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Upload size={20} />
                </div>
                <p className="text-sm font-bold text-gray-700">Klik untuk unggah gambar</p>
                <p className="text-xs text-gray-400">SVG, PNG, JPG atau GIF (maks. 2MB)</p>
                {formData.image && formData.image.startsWith("blob:") && (
                  <div className="mt-4 w-20 h-20 rounded-lg overflow-hidden border border-gray-200 shadow-sm relative z-10">
                    <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            ) : (
              <div>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all"
                  placeholder="https://example.com/image.jpg"
                />
                <p className="text-xs text-gray-400 mt-1">*Tempel tautan gambar langsung</p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Deskripsi</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
              placeholder="Masukkan deskripsi produk..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl font-semibold text-gray-700 hover:bg-gray-100 transition-colors">
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl font-semibold text-white bg-primary hover:opacity-90 transition-opacity shadow-lg shadow-primary/30">
              {initialData ? "Perbarui Produk" : "Tambah Produk"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductFormModal;
