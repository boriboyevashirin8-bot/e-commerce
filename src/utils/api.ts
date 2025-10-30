import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000", 
  headers: {
    "Content-Type": "application/json",
  },
});

const mockUsers = [
  { email: "rasulbek04", password: "123456", role: "user" },
  { email: "admin", password: "admin123", role: "admin" },
];


export const mockLogin = async (data: { email: string; password: string }) => {
  const foundUser = mockUsers.find(
    (u) => u.email === data.email && u.password === data.password
  );
  if (foundUser) {
    return {
      data: {
        token: "fake-jwt-token",
        role: foundUser.role,
        email: foundUser.email,
      },
    };
  } else {
    throw {
      response: {
        data: { message: "Login yoki parol noto‘g‘ri!" },
      },
    };
  }
};

export const mockRegister = async (data: { email: string; password: string }) => {
  const exists = mockUsers.find((u) => u.email === data.email);
  if (exists) {
    throw {
      response: { data: { message: "Bu foydalanuvchi allaqachon mavjud!" } },
    };
  }
  mockUsers.push({ ...data, role: "user" });
  return { data: { message: "Foydalanuvchi muvaffaqiyatli ro‘yxatdan o‘tdi!" } };
};

export default api;

