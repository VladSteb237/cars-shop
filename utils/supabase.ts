import { createClient } from "@supabase/supabase-js";

// Create a single supabase client for interacting with your database
export const supabase = createClient(
  process.env.SUPABASE_URL as string,
  process.env.SUPABASE_KEY as string,
);
const bucket = "cars-shop-new";

export const imageBucket = bucket;

export const getImageUrl = (imagePathOrUrl: string) => {
  if (
    imagePathOrUrl.startsWith("http://") ||
    imagePathOrUrl.startsWith("https://")
  ) {
    return imagePathOrUrl;
  }

  return supabase.storage.from(bucket).getPublicUrl(imagePathOrUrl).data
    .publicUrl;
};

export const deleteImage = async (imagePathOrUrl: string) => {
  if (
    !imagePathOrUrl ||
    imagePathOrUrl.startsWith("http://") ||
    imagePathOrUrl.startsWith("https://")
  ) {
    return;
  }

  const { error } = await supabase.storage
    .from(bucket)
    .remove([imagePathOrUrl]);

  if (error) {
    throw error;
  }
};

export const uploadImage = async (image: File) => {
  const timestamp = Date.now();
  const newName = `${timestamp}-${image.name}`;

  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(newName, image);

  if (error) throw error;

  return newName;
};
