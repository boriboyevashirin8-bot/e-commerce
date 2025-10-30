import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { mockLogin } from "../utils/api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Dispatch, SetStateAction } from "react";
import { motion } from "framer-motion";
import { FaUserAlt, FaLock, FaSignInAlt, FaUserPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

interface LoginForm {
  email: string;
  password: string;
}

interface User {
  email: string;
  role: "admin" | "user";
  token?: string;
}

interface LoginProps {
  setUser: Dispatch<SetStateAction<User | null>>;
}

const schema = yup.object({
  email: yup.string().required("Login majburiy (masalan: rasulbek04 yoki admin)"),
  password: yup.string().required("Parol majburiy"),
});

function Login({ setUser }: LoginProps) {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      const res = await mockLogin(data);

      const userData: User = {
        email: res.data.email,
        role: res.data.role as "admin" | "user",
        token: res.data.token,
      };

      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
      toast.success("Muvaffaqiyatli tizimga kirdingiz!");

      setTimeout(() => {
        if (res.data.role === "admin") {
          window.location.href = "/dashboard";
        } else {
          window.location.href = "/products";
        }
      }, 1500);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Login xatosi!");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #e0e7ff, #f0f9ff)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="shadow-lg border-0"
        style={{
          width: "380px",
          borderRadius: "25px",
          backgroundColor: "white",
          padding: "2rem",
          boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-4"
        >
          <div
            className="d-inline-flex justify-content-center align-items-center rounded-circle mb-3"
            style={{
              width: "70px",
              height: "70px",
              background: "linear-gradient(145deg, #6366f1, #3b82f6)",
              color: "white",
              fontSize: "28px",
              boxShadow: "0 8px 20px rgba(99,102,241,0.3)",
            }}
          >
            <FaSignInAlt />
          </div>
          <h4
            className="fw-bold mb-0"
            style={{
              background: "linear-gradient(90deg, #3b82f6, #6366f1)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Tizimga kirish
          </h4>
        </motion.div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-3"
          >
            <label className="form-label fw-semibold text-secondary small">
              Login (email)
            </label>
            <div className="input-group shadow-sm">
              <span
                className="input-group-text bg-white border-end-0"
                style={{ borderRadius: "12px 0 0 12px" }}
              >
                <FaUserAlt className="text-primary" />
              </span>
              <input
                type="text"
                className="form-control border-start-0"
                placeholder="rasulbek04 yoki admin"
                {...register("email")}
                style={{
                  borderRadius: "0 12px 12px 0",
                  fontSize: "14px",
                }}
              />
            </div>
            {errors.email && (
              <p className="text-danger small mt-1">{errors.email.message}</p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-4"
          >
            <label className="form-label fw-semibold text-secondary small">
              Parol
            </label>
            <div className="input-group shadow-sm">
              <span
                className="input-group-text bg-white border-end-0"
                style={{ borderRadius: "12px 0 0 12px" }}
              >
                <FaLock className="text-primary" />
              </span>
              <input
                type="password"
                className="form-control border-start-0"
                placeholder="Parolingizni kiriting"
                {...register("password")}
                style={{
                  borderRadius: "0 12px 12px 0",
                  fontSize: "14px",
                }}
              />
            </div>
            {errors.password && (
              <p className="text-danger small mt-1">{errors.password.message}</p>
            )}
          </motion.div>

          <motion.button
            whileHover={{
              scale: 1.03,
              background: "linear-gradient(90deg, #4f46e5, #06b6d4)",
            }}
            whileTap={{ scale: 0.96 }}
            type="submit"
            className="btn w-100 fw-semibold text-white shadow-sm"
            style={{
              background: "linear-gradient(90deg, #6366f1, #3b82f6)",
              border: "none",
              borderRadius: "12px",
              padding: "10px 0",
              transition: "0.3s ease",
            }}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Kirilmoqda..." : "Kirish"}
          </motion.button>
        </form>

        <motion.div
          className="text-center mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-muted small mb-2">Hisobingiz yo‘qmi?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/register")}
            className="btn btn-outline-primary w-100 d-flex align-items-center justify-content-center"
            style={{
              borderRadius: "12px",
              fontWeight: 500,
            }}
          >
            <FaUserPlus className="me-2" /> Ro‘yxatdan o‘tish
          </motion.button>
        </motion.div>
      </motion.div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default Login;
