import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import api from "../utils/api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { Link } from "react-router-dom";

interface RegisterForm {
  name: string;
  email: string;
  password: string;
}

const schema = yup.object({
  name: yup.string().required("Ism majburiy"),
  email: yup.string().email("Noto‘g‘ri email format").required("Email majburiy"),
  password: yup.string().min(6, "Kamida 6 ta belgi").required("Parol majburiy"),
});

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      await api.post("/auth/register", data);
      toast.success("Ro‘yxatdan o‘tish muvaffaqiyatli!");
      setTimeout(() => (window.location.href = "/login"), 1500);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Ro‘yxatdan o‘tishda xato!");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
        color: "#fff",
      }}
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white text-dark p-5 rounded-4 shadow-lg"
        style={{ width: "380px", backdropFilter: "blur(10px)" }}
      >
        <h3 className="text-center fw-bold mb-4 text-primary">Ro‘yxatdan o‘tish</h3>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Ism</label>
            <div className="input-group">
              <span className="input-group-text bg-light">
                <FaUser />
              </span>
              <input
                type="text"
                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                placeholder="Ismingizni kiriting"
                {...register("name")}
              />
            </div>
            {errors.name && <p className="text-danger small mt-1">{errors.name.message}</p>}
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <div className="input-group">
              <span className="input-group-text bg-light">
                <FaEnvelope />
              </span>
              <input
                type="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                placeholder="Email kiriting"
                {...register("email")}
              />
            </div>
            {errors.email && <p className="text-danger small mt-1">{errors.email.message}</p>}
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Parol</label>
            <div className="input-group">
              <span className="input-group-text bg-light">
                <FaLock />
              </span>
              <input
                type="password"
                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                placeholder="Parol kiriting"
                {...register("password")}
              />
            </div>
            {errors.password && <p className="text-danger small mt-1">{errors.password.message}</p>}
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            type="submit"
            className="btn btn-primary w-100 fw-semibold py-2"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Yaratilmoqda..." : "Ro‘yxatdan o‘tish"}
          </motion.button>

          <p className="text-center mt-3 mb-0 text-secondary">
            Hisobingiz bormi?{" "}
            <Link to="/login" className="text-decoration-none fw-semibold text-primary">
              Kirish
            </Link>
          </p>
        </form>
      </motion.div>

      <ToastContainer position="top-right" autoClose={2000} />
    </motion.div>
  );
}

export default Register;
