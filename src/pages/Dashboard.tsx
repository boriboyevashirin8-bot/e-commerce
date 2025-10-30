import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaBoxOpen,
  FaUsers,
  FaShoppingCart,
  FaMoneyBillWave,
  FaChartBar,
  FaClipboardList,
} from "react-icons/fa";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Product {
  id: number;
  title: string;
  price: number;
}

interface User {
  id: number;
  firstName: string;
  lastName: string;
}

const Dashboard = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [orders, setOrders] = useState<number>(0);

  useEffect(() => {
    const fetchData = async () => {
      const productsRes = await fetch("https://dummyjson.com/products?limit=10");
      const productsData = await productsRes.json();

      const usersRes = await fetch("https://dummyjson.com/users?limit=10");
      const usersData = await usersRes.json();

      setProducts(productsData.products);
      setUsers(usersData.users);
      setOrders(Math.floor(Math.random() * 80) + 20);
    };

    fetchData();
  }, []);

  const stats = [
    {
      icon: <FaBoxOpen />,
      title: "Mahsulotlar",
      value: products.length,
      color: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    },
    {
      icon: <FaUsers />,
      title: "Foydalanuvchilar",
      value: users.length,
      color: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    },
    {
      icon: <FaShoppingCart />,
      title: "Buyurtmalar",
      value: orders,
      color: "linear-gradient(135deg, #f59e0b, #ef4444)",
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Daromad",
      value: `$${orders * 120}`,
      color: "linear-gradient(135deg, #22c55e, #16a34a)",
    },
  ];

  const salesData = [
    { name: "Du", sales: 240 },
    { name: "Se", sales: 300 },
    { name: "Cho", sales: 220 },
    { name: "Pa", sales: 270 },
    { name: "Ju", sales: 189 },
    { name: "Sha", sales: 239 },
    { name: "Ya", sales: 349 },
  ];

  return (
    <div
      className="container-fluid p-3 p-md-5"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #f8fafc, #eef2ff)",
      }}
    >
      <motion.div
        className="text-center mb-5"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <FaChartBar size={42} color="#4f46e5" className="mb-2" />
        <h2
          className="fw-bold"
          style={{
            color: "#312e81",
            letterSpacing: "0.5px",
          }}
        >
          Admin Panel
        </h2>
      </motion.div>

      <div className="row g-4 justify-content-center mb-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            className="col-12 col-sm-6 col-md-4 col-lg-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="card border-0 text-white text-center shadow-lg rounded-4 p-4"
              style={{
                background: stat.color,
                height: "100%",
              }}
            >
              <div className="fs-1 mb-2">{stat.icon}</div>
              <h6 className="fw-semibold mb-1">{stat.title}</h6>
              <p className="fs-4 fw-bold mb-0">{stat.value}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="card shadow border-0 p-4 mb-5"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ borderRadius: "16px" }}
      >
        <div className="d-flex align-items-center justify-content-center mb-3">
          <FaChartBar size={22} className="me-2 text-primary" />
          <h5 className="fw-bold mb-0">Haftalik Sotuvlar</h5>
        </div>

        <div style={{ width: "100%", height: 250 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#4f46e5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div
        className="card shadow border-0 p-4"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          borderRadius: "16px",
          overflow: "hidden",
        }}
      >
        <div className="d-flex align-items-center justify-content-center mb-3">
          <FaClipboardList size={20} className="me-2 text-success" />
          <h5 className="fw-bold mb-0">So‘nggi mahsulotlar</h5>
        </div>

        <div className="table-responsive">
          <table className="table align-middle table-borderless">
            <thead style={{ background: "#f1f5f9" }}>
              <tr>
                <th className="fw-semibold">#</th>
                <th className="fw-semibold">Mahsulot</th>
                <th className="fw-semibold text-end">Narx</th>
              </tr>
            </thead>
            <tbody>
              {products.slice(0, 8).map((p) => (
                <motion.tr
                  key={p.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: p.id * 0.02 }}
                  whileHover={{ backgroundColor: "#f9fafb" }}
                >
                  <td>{p.id}</td>
                  <td>{p.title}</td>
                  <td className="text-end">${p.price}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
