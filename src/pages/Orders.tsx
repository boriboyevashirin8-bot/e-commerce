import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaBoxOpen,
  FaDollarSign,
  FaCube,
} from "react-icons/fa";

interface Order {
  id: number;
  product: string;
  quantity: number;
  price: number;
  status: "pending" | "delivered" | "cancelled";
  date: string;
  image: string;
}

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=8")
      .then((res) => res.json())
      .then((data) => {
        const mappedOrders: Order[] = data.products.map((item: any) => ({
          id: item.id,
          product: item.title,
          quantity: Math.floor(Math.random() * 3) + 1,
          price: item.price,
          status: ["pending", "delivered", "cancelled"][
            Math.floor(Math.random() * 3)
          ] as Order["status"],
          date: new Date(Date.now() - Math.floor(Math.random() * 10000000000))
            .toISOString()
            .split("T")[0],
          image: item.thumbnail,
        }));
        setOrders(mappedOrders);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "delivered":
        return (
          <span
            className="badge d-flex align-items-center gap-1 px-3 py-2 rounded-pill fw-medium text-white"
            style={{ backgroundColor: "#22c55e" }}
          >
            <FaCheckCircle /> Yetkazildi
          </span>
        );
      case "pending":
        return (
          <span
            className="badge d-flex align-items-center gap-1 px-3 py-2 rounded-pill fw-medium text-dark"
            style={{ backgroundColor: "#facc15" }}
          >
            <FaClock /> Jarayonda
          </span>
        );
      case "cancelled":
        return (
          <span
            className="badge d-flex align-items-center gap-1 px-3 py-2 rounded-pill fw-medium text-white"
            style={{ backgroundColor: "#ef4444" }}
          >
            <FaTimesCircle /> Bekor qilindi
          </span>
        );
      default:
        return <span className="badge bg-secondary">Noma’lum</span>;
    }
  };

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );

  return (
    <div
      className="container py-5"
      style={{
        background: "linear-gradient(135deg, #f9fafb, #ffffff)",
        minHeight: "100vh",
      }}
    >
      <motion.h3
        initial={{ opacity: 0, scale: 0.8, y: -30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 0.8,
          type: "spring",
          stiffness: 120,
        }}
        className="fw-bold mb-5 text-center d-flex justify-content-center align-items-center gap-3"
        style={{
          background: "linear-gradient(90deg, #4f46e5, #06b6d4, #22c55e)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontSize: "2rem",
          letterSpacing: "1px",
        }}
      >
        <motion.span
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "easeInOut",
          }}
        >
        </motion.span>
         Mening Buyurtmalarim
      </motion.h3>

      {orders.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mt-5"
        >
          <FaBoxOpen size={70} className="text-muted mb-3" />
          <h5 className="text-muted">Hozircha sizda buyurtmalar yo‘q </h5>
          <button
            className="btn btn-primary mt-3 shadow-sm px-4"
            onClick={() => (window.location.href = "/products")}
          >
            🛒 Mahsulotlarni ko‘rish
          </button>
        </motion.div>
      ) : (
        <div className="row g-4">
          {orders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07 }}
              className="col-12 col-sm-6 col-md-4 col-lg-3"
            >
              <motion.div
                whileHover={{ scale: 1.03, y: -5 }}
                transition={{ type: "spring", stiffness: 150 }}
                className="card h-100 border-0 shadow-lg rounded-4 overflow-hidden"
                style={{
                  background: "linear-gradient(145deg, #ffffff, #f3f4f6)",
                }}
              >
                <div className="position-relative">
                  <motion.img
                    src={order.image}
                    alt={order.product}
                    className="card-img-top"
                    style={{
                      height: "180px",
                      objectFit: "cover",
                      borderBottom: "2px solid #eaeaea",
                    }}
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="position-absolute top-0 end-0 m-2">
                    {getStatusBadge(order.status)}
                  </div>
                </div>

                <div className="card-body">
                  <h6 className="fw-semibold text-dark mb-2 text-truncate">
                    {order.product.length > 45
                      ? order.product.slice(0, 45) + "..."
                      : order.product}
                  </h6>
                  <p className="text-muted small mb-2 d-flex align-items-center gap-1">
                    <FaCube /> Miqdor: <b>{order.quantity}</b>
                  </p>
                  <p className="text-muted small mb-0 d-flex align-items-center gap-1">
                    <FaDollarSign /> Narx: <b>${order.price}</b>
                  </p>
                </div>

                <div className="card-footer bg-transparent border-0 text-end">
                  <small className="text-muted">{order.date}</small>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
