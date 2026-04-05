"use client";
import { toast } from "sonner";
import { Button } from "../ui/button";

const AddToCart = ({ productId }: { productId: string }) => {
  return (
    <Button
      className="capitalize mt-8"
      size="lg"
      onClick={() => toast.success("Item added to cart!")}>
      Add to Cart
    </Button>
  );
};

export default AddToCart;
