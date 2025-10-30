import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaCartPlus, FaLayerGroup, FaSpinner } from "react-icons/fa6";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  description: string;
}

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [visibleCount, setVisibleCount] = useState(8);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products?limit=100");
        if (!res.ok) throw new Error("Serverdan javob kelmadi");
        const data = await res.json();
        setProducts(data.products);
      } catch (err) {
        console.error(err);
        setError("Mahsulotlarni yuklashda xatolik yuz berdi!");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleLoadMore = () => setVisibleCount((prev) => prev + 8);

  const truncateText = (text: string, length: number) =>
    text.length > length ? text.substring(0, length) + "..." : text;

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div
      className="min-vh-100 py-5"
      style={{
        background:
          "linear-gradient(135deg, #f9fafc 0%, #edf1ff 50%, #d8e1ff 100%)",
      }}
    >
      <div className="container">
        <motion.h2
          className="text-center fw-bold mb-5 d-flex align-items-center justify-content-center gap-2"
          style={{
            color: "#1e293b",
            fontSize: "2.2rem",
            letterSpacing: "0.5px",
          }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <FaLayerGroup size={28} color="#2563eb" /> Eng so‘nggi mahsulotlar
        </motion.h2>

        <div className="row g-4 justify-content-center">
          {products.slice(0, visibleCount).map((p) => (
            <motion.div
              key={p.id}
              className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <div
                className="card border-0 shadow-lg flex-fill"
                style={{
                  borderRadius: "18px",
                  overflow: "hidden",
                  background:
                    "linear-gradient(180deg, #ffffff 0%, #f6f8ff 100%)",
                  boxShadow:
                    "0 4px 12px rgba(0,0,0,0.05), 0 8px 24px rgba(0,0,0,0.08)",
                }}
              >
                <motion.img
                  src={p.thumbnail || "https://via.placeholder.com/220"}
                  alt={p.title}
                  className="card-img-top"
                  style={{
                    height: "220px",
                    objectFit: "cover",
                  }}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.3 }}
                />

                <div className="card-body d-flex flex-column p-3">
                  <h6
                    className="fw-bold mb-2"
                    style={{ color: "#1e293b", fontSize: "1rem" }}
                  >
                    {truncateText(p.title, 30)}
                  </h6>
                  <p
                    className="text-muted small flex-grow-1"
                    style={{ fontSize: "0.9rem" }}
                  >
                    {truncateText(p.description, 60)}
                  </p>

                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span
                      className="fw-bold fs-6"
                      style={{
                        color: "#2563eb",
                        fontWeight: 600,
                      }}
                    >
                      ${p.price}
                    </span>

                    <motion.button
                      className="btn btn-primary btn-sm d-flex align-items-center gap-2"
                      whileHover={{
                        scale: 1.1,
                        boxShadow: "0 0 12px rgba(37,99,235,0.5)",
                        backgroundColor: "#1d4ed8",
                      }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        borderRadius: "30px",
                        padding: "6px 14px",
                        background: "linear-gradient(90deg,#2563eb,#1e40af)",
                        border: "none",
                      }}
                    >
                      <FaCartPlus /> Savatga
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {visibleCount < products.length && (
          <div className="text-center mt-5">
            <motion.button
              onClick={handleLoadMore}
              className="btn btn-lg px-5 py-2 rounded-pill text-white d-flex align-items-center justify-content-center gap-2"
              whileHover={{
                scale: 1.08,
                boxShadow: "0 0 20px rgba(59,130,246,0.5)",
                backgroundColor: "#1e3a8a",
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: "linear-gradient(90deg, #3b82f6, #6366f1)",
                border: "none",
              }}
            >
              <FaSpinner /> Yana yuklash
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;



