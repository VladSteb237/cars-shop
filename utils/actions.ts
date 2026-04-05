"use server";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { currentUser } from "@clerk/nextjs/server";
import {
  imageUrlSchema,
  productSchema,
  validateWithZodSchema,
} from "./schemas";
import { ActionResponse } from "./types";
import { deleteImage, getImageUrl } from "./supabase";
import { revalidatePath } from "next/cache";

// Helper Functions
const renderError = (error: unknown): ActionResponse => {
  console.log(error);
  return {
    message: error instanceof Error ? error.message : "An error occurred",
    status: "error",
  };
};

const getAuthUser = async () => {
  const user = await currentUser();
  if (!user) {
    throw new Error("You must be logged in to access this route");
  }
  return user;
};

// Admin function to verify if the user is an admin before allowing access
const getAdminUser = async () => {
  const user = await getAuthUser();
  if (user.id !== process.env.ADMIN_USER_ID) redirect("/");
  return user;
};

export const fetchAdminProducts = async () => {
  await getAdminUser();
  const products = await prisma.product.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
  return products.map((product) => ({
    ...product,
    image: getImageUrl(product.image),
  }));
};

export const fetchAdminProductDetails = async (productId: string) => {
  await getAdminUser();
  const product = await prisma.product.findUnique({
    where: {
      id: productId,
    },
  });
  if (!product) {
    redirect("/admin/products");
  }
  return {
    ...product,
    image: getImageUrl(product.image),
  };
};

export const updateProductAction = async (
  prevState: any,
  formData: FormData,
): Promise<ActionResponse> => {
  await getAdminUser();
  try {
    const productId = formData.get("id") as string;
    const rawData = Object.fromEntries(formData);
    const parsedData = validateWithZodSchema(productSchema, rawData);
    await prisma.product.update({
      where: { id: productId },
      data: {
        ...parsedData,
      },
    });
    revalidatePath(`/admin/products/${productId}/edit`);
    return {
      message: "Product updated successfully",
      status: "success",
    };
  } catch (error) {
    return renderError(error);
  }
};

export const updateProductImageAction = async (
  prevState: any,
  formData: FormData,
) => {
  await getAuthUser();
  try {
    const productId = formData.get("id") as string;
    const image = formData.get("image") as string;
    const oldImageUrl = formData.get("url") as string;

    const parsedImage = validateWithZodSchema(imageUrlSchema, { image });
    await deleteImage(oldImageUrl);
    await prisma.product.update({
      where: { id: productId },
      data: {
        image: parsedImage.image,
      },
    });
    revalidatePath(`/admin/products/${productId}/edit`);
    return { message: "Product Image updated successfully" };
  } catch (error) {
    return renderError(error);
  }
};

// Example of a server action for fetching products
export const fetchFeaturedProducts = async () => {
  const products = await prisma.product.findMany({
    where: {
      featured: true,
    },
  });
  return products.map((product) => ({
    ...product,
    image: getImageUrl(product.image),
  }));
};

export const fetchAllProducts = async ({ search }: { search?: string }) => {
  const products = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: search, mode: "insensitive" } },
        { company: { contains: search, mode: "insensitive" } },
      ],
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return products.map((product) => ({
    ...product,
    image: getImageUrl(product.image),
  }));
};

export const fetchSingleProduct = async (productId: string) => {
  const product = await prisma.product.findUnique({
    where: {
      id: productId,
    },
  });
  if (!product) {
    redirect("/products");
  }

  return {
    ...product,
    image: getImageUrl(product.image),
  };
};

// Example of a server action for creating a product
export const createProductAction = async (
  prevState: any,
  formData: FormData,
): Promise<ActionResponse> => {
  const user = await getAuthUser();
  try {
    const rowData = Object.fromEntries(formData.entries());
    const parsedData = validateWithZodSchema(productSchema, rowData);
    const parsedImage = validateWithZodSchema(imageUrlSchema, {
      image: rowData.image,
    });

    await prisma.product.create({
      data: {
        ...parsedData,
        image: parsedImage.image,
        clerkId: user.id,
      },
    });
  } catch (error) {
    return renderError(error);
  }
  redirect("/admin/products");
};

export const deleteProductAction = async (prevState: {
  productId: string;
}): Promise<{
  message: string;
  status?: "success" | "error";
  productId?: string;
}> => {
  const { productId } = prevState;
  await getAdminUser();

  try {
    const product = await prisma.product.delete({
      where: {
        id: productId,
      },
    });
    await deleteImage(product.image);
    return {
      message: "Product removed",
      status: "success",
      productId,
    };
  } catch (error) {
    return renderError(error);
  }
};

// Example of a server action for Fetching a favorite product ID for a user
export const fetchFavoriteId = async ({ productId }: { productId: string }) => {
  const user = await getAuthUser();
  const favorite = await prisma.favorite.findFirst({
    where: {
      productId,
      clerkId: user.id,
    },
    select: {
      id: true,
    },
  });
  return favorite?.id || null;
};

export const toggleFavoriteAction = async (prevState: {
  productId: string;
  favoriteId: string | null;
  pathname: string;
}) => {
  const user = await getAuthUser();
  const { productId, favoriteId, pathname } = prevState;
  try {
    if (favoriteId) {
      await prisma.favorite.delete({
        where: {
          id: favoriteId,
        },
      });
    } else {
      await prisma.favorite.create({
        data: {
          productId,
          clerkId: user.id,
        },
      });
    }
    revalidatePath(pathname);
    return {
      message: favoriteId ? "Removed from Faves" : "Added to Faves",
    };
  } catch (error) {
    return renderError(error);
  }
};

export const fetchUserFavorites = async () => {
  const user = await getAuthUser();
  const favorites = await prisma.favorite.findMany({
    where: {
      clerkId: user.id,
    },
    include: {
      product: true,
    },
  });
  return favorites.map((favorite) => ({
    ...favorite,
    product: {
      ...favorite.product,
      image: getImageUrl(favorite.product.image),
    },
  }));
};
