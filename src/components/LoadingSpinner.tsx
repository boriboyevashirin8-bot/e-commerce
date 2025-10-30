import { motion } from "framer-motion";

function LoadingSpinner() {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: "70vh" }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        style={{
          width: 60,
          height: 60,
          border: "6px solid #ccc",
          borderTopColor: "#007bff",
          borderRadius: "50%",
        }}
      />
    </div>
  );
}

export default LoadingSpinner;
