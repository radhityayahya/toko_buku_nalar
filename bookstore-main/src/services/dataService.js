import api from './api';

// Fetch all products (books + stationery)
// We might want to separate them or filter them.
// The original used `books` and `stationery` arrays.
// We can now fetch them with filters.

export const getBooks = async () => {
  try {
    const response = await api.get('/products?category=Novel'); // Example filter, or just get all and filter client side
    // Wait, the original data had mixed categories for books.
    // Let's just fetch all products and filter by is_stationery = false
    const res = await api.get('/products?isStationery=false');
    return res.data;
  } catch (error) {
    console.error("Failed to fetch books", error);
    return [];
  }
};

export const getStationery = async () => {
  try {
    const res = await api.get('/products?isStationery=true');
    return res.data;
  } catch (error) {
    console.error("Failed to fetch stationery", error);
    return [];
  }
};

export const getProductById = async (id) => {
  try {
    const res = await api.get(`/products/${id}`);
    return res.data;
  } catch (error) {
    console.error("Failed to fetch product", error);
    return null;
  }
};

// Vouchers
export const getVouchers = async () => {
  try {
    const res = await api.get('/vouchers');
    return res.data;
  } catch (error) {
    console.error("Failed to fetch vouchers", error);
    return [];
  }
};

// Testimonials
// Testimonials
// Testimonials
export const getTestimonials = async () => {
  // Return static data directly since backend endpoint is not ready
  return [
    {
      id: 1,
      name: "Budi Santoso",
      role: "Mahasiswa",
      text: "Belanja buku di Nalar sangat mudah dan cepat. Pengiriman tepat waktu dan pelayanan sangat memuaskan!",
      avatar: "https://ui-avatars.com/api/?name=Budi+Santoso&background=random",
      rating: 5
    },
    {
      id: 2,
      name: "Siti Rahma",
      role: "Guru",
      text: "Koleksi bukunya lengkap dan harganya terjangkau. Sudah langganan di sini untuk kebutuhan mengajar.",
      avatar: "https://ui-avatars.com/api/?name=Siti+Rahma&background=random",
      rating: 5
    },
    {
      id: 3,
      name: "Andi Wijaya",
      role: "Penulis",
      text: "Platform yang sangat mendukung literasi Indonesia. Senang bisa menemukan buku-buku langka di sini.",
      avatar: "https://ui-avatars.com/api/?name=Andi+Wijaya&background=random",
      rating: 4
    }
  ];
};

// Transactions / Orders (User specific)
export const getMyOrders = async () => {
  try {
    const res = await api.get('/orders/my-orders');
    return res.data;
  } catch (error) {
    console.error("Failed to fetch orders", error);
    return [];
  }
};

// Admin: Get All Orders
export const getAllOrders = async () => {
  try {
    const res = await api.get('/orders');
    return res.data;
  } catch (error) {
    console.error("Failed to fetch all orders", error);
    return [];
  }
};

// Utility
export const formatCurrency = (value) => {
  const numValue = Number(value) || 0;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(numValue);
};

// Admin Product CRUD
export const addBook = async (productData) => {
  try {
    const res = await api.post('/products', productData);
    return res.data;
  } catch (error) {
    console.error("Failed to add book", error);
    throw error;
  }
};

export const updateBook = async (productData) => {
  try {
    // Assuming productData has an id
    const id = productData.id || productData.get('id');
    const res = await api.put(`/products/${id}`, productData);
    return res.data;
  } catch (error) {
    console.error("Failed to update book", error);
    throw error;
  }
};

export const deleteBook = async (id) => {
  try {
    const res = await api.delete(`/products/${id}`);
    return res.data;
  } catch (error) {
    console.error("Failed to delete book", error);
    throw error;
  }
};

// Exports for backward compatibility if any component imports these arrays directly
// Note: Direct import of these arrays will now fail or be empty if components rely on them being synchronous.
// We must check if any component imports `books` directly.
// If they do, we need to refactor those components to use `useEffect` and these async functions.
// For now, I'll export empty arrays but this will break the UI if not refactored.
// I will assume I need to refactor the components too, OR I can try to fetch them eagerly? No, that's async.
// I should inspect where these are used.

export const books = [];
export const stationery = [];
export const testimonials = [];
export const dummyTransactions = [];
export const dummyUsers = [];
export const dummyPurchases = [];
export const dummyVouchers = [];
export const dummyBanners = [];
export const dummySettings = {};
export const dummyMessages = [];
