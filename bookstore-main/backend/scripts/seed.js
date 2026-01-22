const { sequelize, User, Product, Order, OrderItem, Voucher } = require('../models');
const bcrypt = require('bcryptjs');

const books = [
    {
        title: "Laskar Pelangi",
        author_brand: "Andrea Hirata",
        price: 89000,
        originalPrice: 125000,
        category: "Novel",
        tags: ["Novel", "Inspiratif", "Pendidikan"],
        image: "https://placehold.co/400x600/E8F5E9/2E7D32?text=Laskar+Pelangi",
        description: "Novel legendaris karya Andrea Hirata yang menceritakan perjuangan anak-anak Belitung dalam meraih pendidikan dengan penuh semangat dan optimisme.",
        rating: 4.8,
        reviews_count: 1024,
        discount: 30,
        is_stationery: false
    },
    {
        title: "Dilan: Dia adalah Dilanku Tahun 1990",
        author_brand: "Pidi Baiq",
        price: 75000,
        originalPrice: 95000,
        category: "Romance",
        tags: ["Novel", "Romantis", "Fiksi"],
        image: "https://placehold.co/400x600/FCE4EC/C2185B?text=Dilan+1990",
        description: "Kisah cinta remaja yang ringan, ikonik, dan sangat populer di Indonesia. Dilan dengan gaya romantisnya yang unik berhasil mencuri perhatian Milea.",
        rating: 4.7,
        reviews_count: 890,
        discount: 20,
        is_stationery: false
    },
    {
        title: "Filosofi Teras",
        author_brand: "Henry Manampiring",
        price: 92000,
        originalPrice: 115000,
        category: "Self-Development",
        tags: ["Non-Fiksi", "Filosofi", "Development"],
        image: "https://placehold.co/400x600/E3F2FD/1976D2?text=Filosofi+Teras",
        description: "Buku non-fiksi bestseller yang memperkenalkan stoikisme dengan bahasa sederhana dan relevan untuk kehidupan modern.",
        rating: 4.9,
        reviews_count: 1560,
        discount: 20,
        is_stationery: false
    },
    {
        title: "Bumi Manusia",
        author_brand: "Pramoedya Ananta Toer",
        price: 105000,
        originalPrice: 150000,
        category: "Sejarah",
        tags: ["Novel", "Sejarah", "Klasik"],
        image: "https://placehold.co/400x600/FFF3E0/F57C00?text=Bumi+Manusia",
        description: "Novel klasik Indonesia yang mengisahkan kehidupan di masa kolonial Belanda dengan sangat mendalam dan menyentuh.",
        rating: 4.9,
        reviews_count: 2140,
        discount: 30,
        is_stationery: false
    },
    {
        title: "Cantik Itu Luka",
        author_brand: "Eka Kurniawan",
        price: 98000,
        originalPrice: 130000,
        category: "Fiksi",
        tags: ["Novel", "Fiksi", "Magis"],
        image: "https://placehold.co/400x600/F3E5F5/7B1FA2?text=Cantik+Itu+Luka",
        rating: 4.6,
        reviews_count: 780,
        discount: 25,
        is_stationery: false
    },
    {
        title: "Pulang",
        author_brand: "Leila S. Chudori",
        price: 88000,
        originalPrice: 110000,
        category: "Drama",
        tags: ["Novel", "Sejarah", "Drama"],
        image: "https://placehold.co/400x600/E0F2F1/00796B?text=Pulang",
        rating: 4.7,
        reviews_count: 650,
        discount: 20,
        is_stationery: false
    },
    {
        title: "Negeri 5 Menara",
        author_brand: "Ahmad Fuadi",
        price: 79000,
        originalPrice: 99000,
        category: "Inspiratif",
        tags: ["Novel", "Inspiratif", "Pendidikan"],
        image: "https://placehold.co/400x600/FFF9C4/F9A825?text=Negeri+5+Menara",
        rating: 4.8,
        reviews_count: 1320,
        discount: 20,
        is_stationery: false
    },
    {
        title: "Pergi",
        author_brand: "Tere Liye",
        price: 85000,
        originalPrice: 105000,
        category: "Petualangan",
        tags: ["Novel", "Petualangan", "Fiksi"],
        image: "https://placehold.co/400x600/F1F8E9/33691E?text=Pergi",
        rating: 4.5,
        reviews_count: 540,
        discount: 15,
        is_stationery: false
    },
    {
        title: "Hujan",
        author_brand: "Tere Liye",
        price: 75000,
        originalPrice: 95000,
        category: "Fiksi",
        tags: ["Novel", "Drama", "Fantasi"],
        image: "https://placehold.co/400x600/E1F5FE/0277BD?text=Hujan",
        rating: 4.6,
        reviews_count: 1100,
        discount: 20,
        is_stationery: false
    },
    {
        title: "Ronggeng Dukuh Paruk",
        author_brand: "Ahmad Tohari",
        price: 95000,
        originalPrice: 125000,
        category: "Klasik",
        tags: ["Novel", "Budaya", "Klasik"],
        image: "https://placehold.co/400x600/FCE4EC/D81B60?text=Ronggeng",
        rating: 4.7,
        reviews_count: 540,
        discount: 24,
        is_stationery: false
    },
    {
        title: "Jejak Langkah",
        author_brand: "Pramoedya Ananta Toer",
        price: 102000,
        originalPrice: 145000,
        category: "Sejarah",
        tags: ["Novel", "Sejarah", "Klasik"],
        image: "https://placehold.co/400x600/EFEBE9/5D4037?text=Jejak+Langkah",
        rating: 4.8,
        reviews_count: 890,
        discount: 30,
        is_stationery: false
    },
    {
        title: "Saman",
        author_brand: "Ayu Utami",
        price: 85000,
        originalPrice: 110000,
        category: "Kontemporer",
        tags: ["Novel", "Kontemporer", "Drama"],
        image: "https://placehold.co/400x600/F1F8E9/689F38?text=Saman",
        rating: 4.5,
        reviews_count: 560,
        discount: 23,
        is_stationery: false
    },
    {
        title: "Seperti Dendam, Rindu Harus Dibayar Tuntas",
        author_brand: "Eka Kurniawan",
        price: 92000,
        originalPrice: 120000,
        category: "Fiksi",
        tags: ["Novel", "Thriller", "Drama"],
        image: "https://placehold.co/400x600/FBE9E7/D84315?text=Seperti+Dendam",
        rating: 4.7,
        reviews_count: 670,
        discount: 23,
        is_stationery: false
    },
    {
        title: "Gadis Kretek",
        author_brand: "Ratih Kumala",
        price: 78000,
        originalPrice: 98000,
        category: "Romance",
        tags: ["Novel", "Romance", "Sejarah"],
        image: "https://placehold.co/400x600/F3E5F5/8E24AA?text=Gadis+Kretek",
        rating: 4.6,
        reviews_count: 720,
        discount: 20,
        is_stationery: false
    },
    {
        title: "Orang-Orang Biasa",
        author_brand: "Andrea Hirata",
        price: 82000,
        originalPrice: 105000,
        category: "Inspiratif",
        tags: ["Novel", "Inspiratif", "Drama"],
        image: "https://placehold.co/400x600/E0F7FA/00838F?text=Orang+Orang+Biasa",
        rating: 4.5,
        reviews_count: 450,
        discount: 22,
        is_stationery: false
    },
    {
        title: "Rumah Kaca",
        author_brand: "Pramoedya Ananta Toer",
        price: 108000,
        originalPrice: 150000,
        category: "Sejarah",
        tags: ["Novel", "Sejarah", "Politik"],
        image: "https://placehold.co/400x600/FFF8E1/FFA000?text=Rumah+Kaca",
        rating: 4.8,
        reviews_count: 780,
        discount: 28,
        is_stationery: false
    },
    {
        title: "Laut Bercerita",
        author_brand: "Leila S. Chudori",
        price: 95000,
        originalPrice: 120000,
        category: "Drama",
        tags: ["Novel", "Sejarah", "Politik"],
        image: "https://placehold.co/400x600/E8F5E9/388E3C?text=Laut+Bercerita",
        rating: 4.9,
        reviews_count: 1450,
        discount: 21,
        is_stationery: false
    },
    {
        title: "Sang Pemimpi",
        author_brand: "Andrea Hirata",
        price: 87000,
        originalPrice: 115000,
        category: "Inspiratif",
        tags: ["Novel", "Inspiratif", "Pendidikan"],
        image: "https://placehold.co/400x600/E3F2FD/0288D1?text=Sang+Pemimpi",
        rating: 4.7,
        reviews_count: 980,
        discount: 24,
        is_stationery: false
    },
    {
        title: "Supernova: Ksatria, Puteri, dan Bintang Jatuh",
        author_brand: "Dee Lestari",
        price: 99000,
        originalPrice: 130000,
        category: "Fiksi Ilmiah",
        tags: ["Novel", "Sci-Fi", "Romance"],
        image: "https://placehold.co/400x600/EDE7F6/5E35B1?text=Supernova",
        rating: 4.8,
        reviews_count: 1120,
        discount: 24,
        is_stationery: false
    },
    {
        title: "Ayat-Ayat Cinta",
        author_brand: "Habiburrahman El Shirazy",
        price: 76000,
        originalPrice: 95000,
        category: "Religi",
        tags: ["Novel", "Religi", "Romance"],
        image: "https://placehold.co/400x600/FFF3E0/FF6F00?text=Ayat+Ayat+Cinta",
        rating: 4.6,
        reviews_count: 1580,
        discount: 20,
        is_stationery: false
    }
];

const stationery = [
    {
        title: "Buku Tulis Premium A5",
        author_brand: "Sidu",
        price: 15000,
        category: "Kertas",
        image: "https://placehold.co/400x400?text=Buku+Tulis",
        is_stationery: true
    },
    {
        title: "Pulpen Gel 0.5mm (Set 12)",
        author_brand: "Faster",
        price: 45000,
        category: "Alat Tulis",
        image: "https://placehold.co/400x400?text=Pulpen",
        is_stationery: true
    },
    {
        title: "Correction Tape",
        author_brand: "Kenko",
        price: 12000,
        category: "Koreksi",
        image: "https://placehold.co/400x400?text=Correction",
        is_stationery: true
    },
    {
        title: "Stapler Heavy Duty",
        author_brand: "Max",
        price: 65000,
        category: "Perlengkapan",
        image: "https://placehold.co/400x400?text=Stapler",
        is_stationery: true
    },
    {
        title: "Sticky Notes Warna-warni",
        author_brand: "Post-it",
        price: 25000,
        category: "Kertas",
        image: "https://placehold.co/400x400?text=Sticky+Notes",
        is_stationery: true
    },
    {
        title: "Gunting Stainless",
        author_brand: "Joyko",
        price: 18000,
        category: "Alat Potong",
        image: "https://placehold.co/400x400?text=Gunting",
        is_stationery: true
    },
    {
        title: "Highlighter Set (6 Warna)",
        author_brand: "Stabilo",
        price: 55000,
        category: "Marker",
        image: "https://placehold.co/400x400?text=Highlighter",
        is_stationery: true
    },
    {
        title: "Binder Clip (Set 20)",
        author_brand: "Kenko",
        price: 8000,
        category: "Organizer",
        image: "https://placehold.co/400x400?text=Clips",
        is_stationery: true
    },
    {
        title: "Map Kertas L-Folder",
        author_brand: "Bantex",
        price: 3500,
        category: "Organizer",
        image: "https://placehold.co/400x400?text=Folder",
        is_stationery: true
    },
    {
        title: "Kalkulator Ilmiah",
        author_brand: "Casio",
        price: 185000,
        category: "Elektronik",
        image: "https://placehold.co/400x400?text=Kalkulator",
        is_stationery: true
    },
];

const vouchers = [
    {
        code: "WELCOME10",
        discount: 10,
        type: "Percentage",
        minPurchase: 0,
        maxDiscount: 20000,
        expiryDate: "2024-12-31",
        usageLimit: 1000,
        status: "Active",
        description: "Welcome discount for new users"
    },
    {
        code: "FLASH50",
        discount: 50,
        type: "Fixed",
        minPurchase: 100000,
        expiryDate: "2024-02-14",
        usageLimit: 50,
        status: "Active",
        description: "Flash sale discount 50k off"
    },
    {
        code: "FREESHIP",
        discount: 100,
        type: "Percentage",
        minPurchase: 150000,
        maxDiscount: 15000,
        expiryDate: "2024-06-30",
        usageLimit: 500,
        status: "Active",
        description: "Free shipping up to 15k"
    },
    {
        code: "BOOKLOVER",
        discount: 15,
        type: "Percentage",
        minPurchase: 200000,
        maxDiscount: 50000,
        expiryDate: "2023-12-31",
        usageLimit: 200,
        status: "Expired",
        description: "Book lover discount"
    }
];

const seed = async () => {
    try {
        await sequelize.sync({ force: true }); // Drop and recreate tables

        // Seed Users
        const passwordHash = await bcrypt.hash('password123', 10);
        const adminHash = await bcrypt.hash('admin123', 10);

        const users = [
            {
                name: 'Admin User',
                email: 'admin@tokobuku.com',
                password: adminHash,
                role: 'admin',
                avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff',
                address: 'Jakarta, Indonesia'
            },
            {
                name: 'User One',
                email: 'user@tokobuku.com',
                password: passwordHash, // password123
                role: 'customer',
                avatar: 'https://ui-avatars.com/api/?name=User+One',
                address: 'Jl. Test No. 1'
            }
        ];

        await User.bulkCreate(users);
        console.log('Users seeded.');

        // Seed Products
        await Product.bulkCreate([...books, ...stationery]);
        console.log('Products seeded.');

        // Seed Vouchers
        await Voucher.bulkCreate(vouchers);
        console.log('Vouchers seeded.');

        // Create some dummy orders
        const customer = await User.findOne({ where: { email: 'user@tokobuku.com' } });
        const product1 = await Product.findOne({ where: { title: 'Laskar Pelangi' } });
        const product2 = await Product.findOne({ where: { title: 'Filosofi Teras' } });

        if (customer && product1) {
            const order = await Order.create({
                id: 'ORD-001',
                userId: customer.id,
                totalAmount: product1.price + (product2 ? product2.price : 0),
                status: 'Paid',
                shippingAddress: customer.address
            });

            await OrderItem.create({
                orderId: order.id,
                productId: product1.id,
                quantity: 1,
                priceAtPurchase: product1.price
            });

            if (product2) {
                await OrderItem.create({
                    orderId: order.id,
                    productId: product2.id,
                    quantity: 1,
                    priceAtPurchase: product2.price
                });
            }
        }
        console.log('Dummy orders seeded.');

        process.exit(0);
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
};

seed();
