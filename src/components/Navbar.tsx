import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaShoppingCart,
  FaChartBar,
  FaBoxOpen,
  FaSignOutAlt,
  FaBars,
  FaClipboardList,
} from "react-icons/fa";
import { useState } from "react";
import { User } from "../App";

interface NavbarProps {
  user: User;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogoutClick = () => {
    onLogout();
    navigate("/login");
  };

  const isActive = (path: string) =>
    location.pathname === path ? "text-white fw-semibold" : "text-light opacity-75";

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="shadow-sm"
      style={{
        background: "linear-gradient(90deg, #1e40af, #3b82f6)",
      }}
    >
      <div className="container d-flex justify-content-between align-items-center py-3">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="d-flex align-items-center gap-2"
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        >
          <FaBoxOpen size={26} color="#fff" />
          <span className="fw-bold fs-5 text-white">E-Commerce</span>
        </motion.div>

        <div className="d-none d-lg-flex align-items-center gap-4">
          {user.role === "user" && (
            <>
              <Link className={`nav-link ${isActive("/products")}`} to="/products">
                <FaShoppingCart className="me-1" /> Mahsulotlar
              </Link>
              <Link className={`nav-link ${isActive("/orders")}`} to="/orders">
                <FaClipboardList className="me-1" /> Buyurtmalar
              </Link>
            </>
          )}
          {user.role === "admin" && (
            <Link className={`nav-link ${isActive("/dashboard")}`} to="/dashboard">
              <FaChartBar className="me-1" /> Admin panel
            </Link>
          )}
        </div>

        <div className="d-none d-lg-flex align-items-center gap-3">
          <span className="text-light small">
            <motion.span whileHover={{ scale: 1.05 }} className="fw-semibold">
              {user.email}
            </motion.span>{" "}
            <span className="badge bg-light text-primary ms-1">{user.role}</span>
          </span>
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: "#2563eb" }}
            whileTap={{ scale: 0.9 }}
            className="btn btn-light btn-sm d-flex align-items-center gap-1"
            onClick={handleLogoutClick}
            style={{
              borderRadius: "30px",
              padding: "6px 12px",
            }}
          >
            <FaSignOutAlt /> Chiqish
          </motion.button>
        </div>

        <motion.button
          className="btn text-white d-lg-none"
          whileTap={{ scale: 0.9 }}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <FaBars size={22} />
        </motion.button>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white shadow-sm py-3 d-lg-none"
          style={{
            borderTopLeftRadius: "10px",
            borderTopRightRadius: "10px",
          }}
        >
          <div className="container d-flex flex-column gap-3">
            {user.role === "user" && (
              <>
                <Link
                  className="text-dark fw-semibold text-decoration-none"
                  to="/products"
                  onClick={() => setMenuOpen(false)}
                >
                  <FaShoppingCart className="me-2 text-primary" />
                  Mahsulotlar
                </Link>
                <Link
                  className="text-dark fw-semibold text-decoration-none"
                  to="/orders"
                  onClick={() => setMenuOpen(false)}
                >
                  <FaClipboardList className="me-2 text-primary" />
                  Buyurtmalar
                </Link>
              </>
            )}
            {user.role === "admin" && (
              <Link
                className="text-dark fw-semibold text-decoration-none"
                to="/dashboard"
                onClick={() => setMenuOpen(false)}
              >
                <FaChartBar className="me-2 text-primary" />
                Admin panel
              </Link>
            )}
            <hr className="my-1" />
            <button
              onClick={handleLogoutClick}
              className="btn btn-outline-primary d-flex align-items-center justify-content-center gap-2"
            >
              <FaSignOutAlt /> Chiqish
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
