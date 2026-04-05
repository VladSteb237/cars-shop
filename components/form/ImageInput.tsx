"use client";
import type { ChangeEvent } from "react";
import { useMemo, useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { createClient } from "@/lib/supabase/client";

const bucket = "cars-shop-new";
const maxUploadSize = 5 * 1024 * 1024;

const ImageInput = () => {
  const name = "image";
  const supabase = useMemo(() => createClient(), []);
  const [isUploading, setIsUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");

  const handleUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    setError("");

    if (!file) {
      setImageUrl("");
      return;
    }

    if (!file.type.startsWith("image/")) {
      setImageUrl("");
      setError("File must be an image.");
      return;
    }

    if (file.size > maxUploadSize) {
      setImageUrl("");
      setError("File size must be less than 5 MB.");
      return;
    }

    setIsUploading(true);

    try {
      const fileExt = file.name.split(".").pop() ?? "jpg";
      const filePath = `products/${Date.now()}-${crypto.randomUUID()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        throw uploadError;
      }

      setImageUrl(filePath);
    } catch (uploadError) {
      setImageUrl("");
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Image upload failed.",
      );
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="mb-2 space-y-2">
      <Label htmlFor={name} className="capitalize">
        Image
      </Label>
      <Input
        id={name}
        type="file"
        required
        accept="image/*"
        className="cursor-pointer"
        onChange={handleUpload}
        disabled={isUploading}
      />
      <input type="hidden" name={name} value={imageUrl} required />
      {isUploading && (
        <p className="text-sm text-muted-foreground">Uploading image...</p>
      )}
      {error && <p className="text-sm text-destructive">{error}</p>}
      {imageUrl && !error && (
        <p className="text-sm text-muted-foreground">Image uploaded.</p>
      )}
    </div>
  );
};

export default ImageInput;
