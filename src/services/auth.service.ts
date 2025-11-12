import { prisma } from "../prismaClient";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt";

interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone?: string;
  role?: "SOCIETY" | "OWNER";
}

interface LoginData {
  email: string;
  password: string;
}

interface UpdateRoleData {
    userId: string;
    newRole: "SOCIETY" | "OWNER";
}

export const registerUser = async (data: RegisterData) => {
  const { name, email, password, phone, role } = data;

  // cek apakah user sudah ada
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) throw new Error("Email sudah terdaftar.");

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      phone,
      role: role || "SOCIETY",
    },
  });

  return { user };
};

export const loginUser = async (data: LoginData) => {
  const { email, password } = data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error("Email tidak ditemukan.");

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) throw new Error("Password salah.");

  const token = generateToken({ id: user.id, role: user.role });
  return { user, token };
};

export const updateUserRole = async (data: UpdateRoleData) => {
  // Validasi role baru (optional)
    const { userId, newRole } = data;

  // Update role di database
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: { role: newRole },
  });

  return { user: updatedUser };
};