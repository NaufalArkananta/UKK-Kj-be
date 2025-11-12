import { prisma } from "../prismaClient";

interface KosImageInput {
  url: string;
}

interface KosInput {
  name: string;
  address: string;
  description?: string;
  pricePerMonth: number;
  genderType: "MALE" | "FEMALE" | "MIXED";
  ownerId: string;
  images?: KosImageInput[];
}

export const addKosWithImages = async (data: KosInput) => {
  const { name, address, description, pricePerMonth, genderType, ownerId, images } = data;

  // 1️⃣ Pastikan owner ada
  const owner = await prisma.user.findUnique({
    where: { id: ownerId },
  });

  if (!owner) throw new Error("Owner tidak ditemukan");

  if (owner.role !== "OWNER") throw new Error("User ini bukan owner");

  // 2️⃣ Cek apakah kos dengan nama yang sama sudah ada untuk owner ini
  const existingKos = await prisma.kos.findFirst({
    where: {
      name,
      ownerId,
    },
  });

  if (existingKos) throw new Error("Kos dengan nama tersebut sudah ada");

  // 3️⃣ Buat kos dan simpan sekaligus daftar gambar
  const kos = await prisma.kos.create({
    data: {
      name,
      address,
      description,
      pricePerMonth,
      genderType,
      ownerId,
      images: images && images.length > 0
        ? {
            create: images.map((img) => ({ url: img.url })),
          }
        : undefined,
    },
    include: {
      images: true,
    },
  });

  return { kos };
};

export const showAllkos = async () => {
  const kosList = await prisma.kos.findMany({
    include: {
      images: true,
      owner: true,
      reviews: true,
        facilities: true,
        bookings: true
    },
  });
  return { kosList };
};

export const showKosByGender = async (genderType: "MALE" | "FEMALE" | "MIXED") => {
  const kosList = await prisma.kos.findMany({
    where: { genderType },
    include: {
      images: true,
      owner: true,
      reviews: true,
        facilities: true,
        bookings: true
    },
  });
  return { kosList };
};

export const showKosById = async (id: string) => {
  const existingKos = await prisma.kos.findUnique({
    where: { id },
    include: {
      images: true,
      owner: true,
      reviews: true,
        facilities: true,
        bookings: true
    },
  });
  if (!existingKos) throw new Error("Kos tidak ditemukan");

  const kos = await prisma.kos.findUnique({
    where: { id },
    include: {
      images: true,
      owner: true,
      reviews: true,
        facilities: true,
        bookings: true
    },
  });
  return { kos };
};

export const updateKos = async (id: string, data: Partial<KosInput>) => {
  const existingKos = await prisma.kos.findUnique({ where: { id } });
  if (!existingKos) throw new Error("Kos tidak ditemukan");

  // ownerId is not updatable via this endpoint, so exclude it from the update payload
  const { ownerId, images, ...updatable } = data;

  // prepare Prisma-compatible update object, handling images (replace existing images if provided)
  const updateData: any = { ...updatable };
  if (images && images.length > 0) {
    updateData.images = {
      deleteMany: {},
      create: images.map((img) => ({ url: img.url })),
    };
  }

  const updatedKos = await prisma.kos.update({
    where: { id },
    data: updateData,
  });
  return { updatedKos };
};

export const deleteKos = async (id: string) => {
  const existingKos = await prisma.kos.findUnique({ where: { id } });
  if (!existingKos) throw new Error("Kos tidak ditemukan");

  const deletedKos = await prisma.kos.delete({ where: { id } });
  return { deletedKos };
};