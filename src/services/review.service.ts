import { prisma } from "../prismaClient";

/* ===============================
   1️⃣ SHOW ALL REVIEWS FOR A KOS
   =============================== */
export const getReviewsByKosId = async (kosId: string) => {
  const reviews = await prisma.review.findMany({
    where: { kosId },
    include: {
      user: {
        select: { id: true, name: true }
      },
      replies: {
        include: {
          owner: {
            select: { id: true, name: true }
          }
        }
      }
    },
    orderBy: { createdAt: "desc" }
  });

  // Batasi setiap rating tidak lebih dari 5
  const sanitizedReviews = reviews.map(r => ({
    ...r,
    rating: r.rating ? Math.min(Math.max(r.rating, 1), 5) : null
  }));

  // Hitung rata-rata rating dari semua review
  const validRatings = sanitizedReviews
    .map(r => r.rating)
    .filter((val): val is number => val !== null);

  let averageRating = null;
  if (validRatings.length > 0) {
    const sum = validRatings.reduce((a, b) => a + b, 0);
    averageRating = Math.min(sum / validRatings.length, 5); // Batasi max 5
  }

  return {
    averageRating,
    totalReviews: reviews.length,
    reviews: sanitizedReviews
  };
};

/* ===============================
   2️⃣ ADD REVIEW (SOCIETY)
   =============================== */
interface AddReviewData {
  userId: string;
  kosId: string;
  comment: string;
  rating?: number;
}

export const addReview = async (data: AddReviewData) => {
  const { userId, kosId, comment, rating } = data;

  // cek apakah kos ada
  const kos = await prisma.kos.findUnique({ where: { id: kosId } });
  if (!kos) throw new Error("Kos not found");

  // validasi rating (minimal 1, maksimal 5)
  const validRating = rating ? Math.min(Math.max(rating, 1), 5) : null;

  // tambah review baru
  const review = await prisma.review.create({
    data: {
      userId,
      kosId,
      comment,
      rating: validRating
    },
    include: {
      user: { select: { id: true, name: true } },
      kos: { select: { id: true, name: true } }
    }
  });

  return review;
};

/* ===============================
   3️⃣ OWNER REPLY TO REVIEW
   =============================== */
export const addReply = async (data: { ownerId: string; reviewId: string; message: string }) => {
  const { ownerId, reviewId, message } = data;

  // Cek apakah review ada
  const review = await prisma.review.findUnique({ where: { id: reviewId } });
  if (!review) throw new Error("Review not found");

  // Cek apakah ownerId valid
  if (!ownerId) throw new Error("Owner ID is missing");

  // Buat reply baru
  const reply = await prisma.reply.create({
    data: {
      message,
      reviewId, // relasi ke review
      ownerId   // relasi ke user (owner)
    },
    include: {
      owner: { select: { id: true, name: true } },
      review: { select: { id: true, comment: true } }
    }
  });

  return reply;
};

/* ===============================
   4️⃣ UPDATE REVIEW
   =============================== */
interface UpdateReviewData {
  userId: string;
  reviewId: string;
  comment?: string;
  rating?: number;
}

export const updateReview = async (data: UpdateReviewData) => {
  const { userId, reviewId, comment, rating } = data;

  // cari review
  const review = await prisma.review.findUnique({ where: { id: reviewId } });
  if (!review) throw new Error("Review not found");

  // pastikan hanya pembuatnya yang bisa ubah
  if (review.userId !== userId) {
    throw new Error("You are not allowed to edit this review");
  }

  // validasi rating max 5
  const validRating = rating ? Math.min(Math.max(rating, 1), 5) : review.rating;

  // update review
  const updated = await prisma.review.update({
    where: { id: reviewId },
    data: {
      comment: comment ?? review.comment,
      rating: validRating
    }
  });

  return updated;
};

/* ===============================
   5️⃣ DELETE REVIEW
   =============================== */
export const deleteReview = async (userId: string, reviewId: string) => {
  const review = await prisma.review.findUnique({ where: { id: reviewId } });
  if (!review) throw new Error("Review not found");

  // pastikan hanya pembuat yang boleh hapus
  if (review.userId !== userId) {
    throw new Error("You are not allowed to delete this review");
  }

  await prisma.review.delete({ where: { id: reviewId } });

  return { message: "Review deleted successfully" };
};

/* ===============================
   6️⃣ UPDATE REPLY (OWNER)
   =============================== */
interface UpdateReplyData {
  ownerId: string;
  replyId: string;
  message: string;
}

export const updateReply = async (data: UpdateReplyData) => {
  const { ownerId, replyId, message } = data;

  const reply = await prisma.reply.findUnique({ where: { id: replyId } });
  if (!reply) throw new Error("Reply not found");

  // pastikan hanya pembuat (owner) yang boleh edit
  if (reply.ownerId !== ownerId) {
    throw new Error("You are not allowed to edit this reply");
  }

  const updatedReply = await prisma.reply.update({
    where: { id: replyId },
    data: { message },
    include: {
      review: { select: { id: true, comment: true } },
      owner: { select: { id: true, name: true } }
    }
  });

  return updatedReply;
};

/* ===============================
   7️⃣ DELETE REPLY (OWNER)
   =============================== */
export const deleteReply = async (ownerId: string, replyId: string) => {
  const reply = await prisma.reply.findUnique({ where: { id: replyId } });
  if (!reply) throw new Error("Reply not found");

  // pastikan hanya pembuat (owner) yang boleh hapus
  if (reply.ownerId !== ownerId) {
    throw new Error("You are not allowed to delete this reply");
  }

  await prisma.reply.delete({ where: { id: replyId } });

  return { message: "Reply deleted successfully" };
};
