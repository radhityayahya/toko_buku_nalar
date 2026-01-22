import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  DollarSign,
  MoreHorizontal,
  Plus,
  Mic,
  Send,
  BookOpen,
  ShoppingCart,
  TrendingUp,
  Package,
  Clock,
  CheckCircle,
  XCircle,
  TrendingDown,
} from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const DashboardPage = () => {
  return (
    <div className="grid grid-cols-12 gap-6 font-sans">
      {/* --- Main Section (Left 8 Cols) --- */}
      <div className="col-span-12 xl:col-span-8 space-y-6">
        {/* 1. Top Stats - 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            title="Total Pendapatan"
            amount="Rp 45.2 jt"
            change="+ 12.5%"
            isPositive
            icon={DollarSign}
            color="bg-purple-100 text-purple-600"
            chartData={[30, 40, 35, 50, 49, 60, 70]}
            chartColor="rgba(34, 197, 94, 1)"
          />
          <StatCard
            title="Total Pesanan"
            amount="1,245"
            change="+ 5.2%"
            isPositive
            icon={ShoppingCart}
            color="bg-blue-100 text-blue-600"
            chartData={[20, 30, 25, 40, 35, 50]}
            chartColor="rgba(59, 130, 246, 1)"
          />
          <StatCard
            title="Buku Terjual"
            amount="3,840"
            change="- 2.1%"
            isPositive={false}
            icon={BookOpen}
            color="bg-purple-100 text-purple-600"
            chartData={[40, 35, 50, 49, 30, 45]}
            chartColor="rgba(168, 85, 247, 1)"
          />
        </div>

        {/* 2. Revenue Flow Chart */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-800">Arus Pendapatan</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span> Pemasukan
              </div>
              <select className="text-sm bg-gray-50 border-none rounded-lg px-2 py-1 text-gray-500 outline-none">
                <option>Year 2024</option>
              </select>
            </div>
          </div>
          <div className="h-64">
            <RevenueChart />
          </div>
        </div>

        {/* 3. Bottom Section: Transactions & Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Recent Transactions (Bawah Kiri) */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800">Transaksi Terakhir</h3>
              <button className="text-sm text-purple-600 font-bold hover:underline">Lihat Semua</button>
            </div>
            <div className="space-y-4">
              {[
                { name: "Ahmad Dani", date: "Jan 16, 10:00", amount: "Rp 350.000", status: "Paid" },
                {
                  name: "Siti Nurhaliza",
                  date: "Jan 15, 14:30",
                  amount: "Rp 120.000",
                  status: "Pending",
                },
                { name: "Budi Santoso", date: "Jan 15, 09:15", amount: "Rp 450.000", status: "Shipped" },
                { name: "Rina Wati", date: "Jan 14, 18:00", amount: "Rp 200.000", status: "Cancelled" },
                { name: "Doni Tata", date: "Jan 14, 12:00", amount: "Rp 85.000", status: "Paid" },
              ].map((order, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-500 group-hover:bg-white group-hover:shadow-sm transition-all">
                      {order.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-800">{order.name}</p>
                      <p className="text-xs text-gray-400">{order.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block text-sm font-bold text-gray-800">{order.amount}</span>
                    <StatusBadge status={order.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Status / Efficiency (Bawah Kanan) */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-800">Status Order</h3>
            </div>
            <div className="flex-1 flex items-center justify-center relative min-h-[200px]">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
                <span className="text-3xl font-bold text-gray-800">1,245</span>
                <span className="text-xs text-gray-400">Total Pesanan</span>
              </div>
              <OrderStatusChart />
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <StatusItem color="bg-purple-500" label="Lunas" value="45%" />
              <StatusItem color="bg-blue-500" label="Dikirim" value="25%" />
              <StatusItem color="bg-yellow-400" label="Pending" value="20%" />
              <StatusItem color="bg-red-400" label="Batal" value="10%" />
            </div>
          </div>
        </div>
      </div>

      {/* --- Right Sidebar (Right 4 Cols) --- */}
      <div className="col-span-12 xl:col-span-4 h-full">
        {/* Top Selling Books */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col h-full">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-800">Buku Terlaris</h3>
            <button>
              <MoreHorizontal className="text-gray-400 w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 flex flex-col gap-6">
            {/* Rank 1 - Big Highlight */}
            <div className="bg-purple-50/50 rounded-3xl p-6 flex flex-col items-center text-center relative group overflow-hidden border border-purple-100">
              <div className="absolute top-0 right-0 bg-purple-500 text-white text-xs font-bold px-3 py-1.5 rounded-bl-2xl z-10">
                #1 Best Seller
              </div>
              <div className="w-32 h-44 rounded-xl shadow-xl overflow-hidden mb-4 transform group-hover:scale-105 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1592496431122-2349e0fbc666?auto=format&fit=crop&q=80&w=800"
                  className="w-full h-full object-cover"
                  alt="The Psychology of Money"
                />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">The Psychology of Money</h3>
              <p className="text-sm text-gray-500 mb-3">Morgan Housel</p>

              <div className="flex items-center gap-4 w-full justify-center bg-white p-3 rounded-2xl border border-gray-100 shadow-sm">
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Harga</p>
                  <p className="text-sm font-bold text-gray-900">Rp 125.000</p>
                </div>
                <div className="w-px h-8 bg-gray-100"></div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Terjual</p>
                  <p className="text-sm font-bold text-purple-600">1,204 terjual</p>
                </div>
              </div>
            </div>

            {/* Other Ranks - List */}
            <div className="space-y-5 flex-1 overflow-y-auto pr-1 custom-scrollbar">
              <BookItem
                title="Atomic Habits"
                author="James Clear"
                sales="980 terjual"
                price="Rp 180.000"
                trend="+8%"
                image="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800"
                rank={2}
              />
              <BookItem
                title="Deep Work"
                author="Cal Newport"
                sales="850 terjual"
                price="Rp 150.000"
                trend="+15%"
                image="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800"
                rank={3}
              />
              <BookItem
                title="Rich Dad Poor Dad"
                author="Robert Kiyosaki"
                sales="720 terjual"
                price="Rp 110.000"
                trend="-2%"
                image="https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=800"
                rank={4}
                isDown
              />
              <BookItem
                title="Sapiens"
                author="Yuval Noah Harari"
                sales="500 terjual"
                price="Rp 160.000"
                trend="+5%"
                image="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800"
                rank={5}
              />
            </div>
          </div>

          <button className="w-full mt-4 py-3 rounded-xl bg-gray-50 text-sm font-bold text-gray-600 hover:bg-gray-100 transition-colors">
            Lihat Semua Buku
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Sub Components ---

const StatCard = ({ title, amount, change, isPositive, icon: Icon, color, chartData, chartColor }) => {
  return (
    <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-300">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2.5 rounded-xl ${color}`}>
          <Icon size={22} strokeWidth={2.5} />
        </div>
      </div>
      <div>
        <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-gray-800 mb-2 tracking-tight">{amount}</h3>
        <div className="flex items-center gap-2">
          <span
            className={`text-xs font-bold px-2 py-0.5 rounded-md flex items-center gap-1 ${
              isPositive ? "bg-purple-50 text-purple-600" : "bg-red-50 text-red-500"
            }`}>
            {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {change}
          </span>
          <span className="text-xs text-gray-400 font-medium">vs bulan lalu</span>
        </div>
      </div>
      {/* Tiny Chart Background Stub */}
      <div className="h-12 mt-4 -mx-2">
        <SimpleLineChart data={chartData} color={chartColor} />
      </div>
    </div>
  );
};

const BookItem = ({ title, author, sales, price, trend, image, rank, isDown }) => (
  <div className="flex items-center gap-4 group cursor-pointer">
    <div className="relative w-12 h-16 rounded-lg overflow-hidden shrink-0 shadow-md transform group-hover:scale-105 transition-transform duration-300">
      <img src={image} alt={title} className="w-full h-full object-cover" />
      <div className="absolute top-0 left-0 bg-black/60 backdrop-blur-sm text-white text-[10px] w-5 h-5 flex items-center justify-center font-bold rounded-br-lg">
        {rank}
      </div>
    </div>
    <div className="flex-1 min-w-0">
      <h4 className="text-sm font-bold text-gray-800 truncate group-hover:text-purple-600 transition-colors">
        {title}
      </h4>
      <div className="flex items-center gap-2">
        <p className="text-xs text-gray-500 truncate max-w-[80px]">{author}</p>
        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
        <p className="text-xs text-gray-400">{sales}</p>
      </div>

      <div className="flex items-center gap-2 mt-1">
        <span
          className={`text-[10px] px-1.5 py-0.5 rounded flex items-center gap-0.5 font-bold ${
            isDown ? "bg-red-50 text-red-500" : "bg-purple-50 text-purple-600"
          }`}>
          {isDown ? <TrendingDown size={10} /> : <TrendingUp size={10} />} {trend}
        </span>
      </div>
    </div>
    <div className="text-right">
      <span className="text-sm font-bold text-gray-800 block">{price}</span>
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  let classes = "";
  if (status === "Paid") classes = "bg-purple-100 text-purple-600";
  else if (status === "Pending") classes = "bg-yellow-100 text-yellow-600";
  else if (status === "Shipped") classes = "bg-blue-100 text-blue-600";
  else if (status === "Cancelled") classes = "bg-red-100 text-red-600";
  else classes = "bg-gray-100 text-gray-600";

  return (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full inline-block mt-1 ${classes}`}>
      {status}
    </span>
  );
};

const StatusItem = ({ color, label, value }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-2">
      <span className={`w-2.5 h-2.5 rounded-full ${color}`}></span>
      <span className="text-xs font-medium text-gray-500">{label}</span>
    </div>
    <span className="text-xs font-bold text-gray-700">{value}</span>
  </div>
);

// Chart Components
const RevenueChart = () => {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Revenue",
        data: [12, 19, 15, 25, 22, 30, 28, 35, 40, 45, 38, 50],
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 200);
          gradient.addColorStop(0, "#A855F7");
          gradient.addColorStop(1, "#D8B4FE");
          return gradient;
        },
        borderRadius: 4,
        barThickness: 20,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: { color: "#9CA3AF", font: { size: 11 } },
      },
      y: {
        grid: { color: "#F3F4F6", borderDash: [5, 5] },
        border: { display: false },
        ticks: {
          callback: (val) => val + "jt",
          stepSize: 10,
          color: "#9CA3AF",
          font: { size: 11 },
        },
      },
    },
  };

  return <Bar data={data} options={options} />;
};

const OrderStatusChart = () => {
  const data = {
    labels: ["Paid", "Shipped", "Pending", "Cancelled"],
    datasets: [
      {
        data: [45, 25, 20, 10],
        backgroundColor: [
          "#A855F7", // Paid
          "#3B82F6", // Shipped
          "#FACC15", // Pending
          "#F87171", // Cancelled
        ],
        borderWidth: 0,
        hoverOffset: 4,
        cutout: "80%",
      },
    ],
  };

  const options = {
    plugins: { legend: { display: false } },
    maintainAspectRatio: false,
  };

  return <Doughnut data={data} options={options} />;
};

const SimpleLineChart = ({ data, color }) => {
  const chartData = {
    labels: data.map((_, i) => i),
    datasets: [
      {
        data: data,
        borderColor: color,
        backgroundColor: "transparent",
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 0,
      },
    ],
  };

  return (
    <Line
      data={chartData}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { display: false }, y: { display: false } },
      }}
    />
  );
};

export default DashboardPage;
