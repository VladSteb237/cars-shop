import Link from "next/link";
import { ShoppingCart } from "lucide-react";

const CartButton = () => {
  const numItemsInCart = 1;
  return (
    <Link
      href="/cart"
      className="relative inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-sm transition-all outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 dark:border-input dark:bg-input/30 dark:hover:bg-input/50">
      <ShoppingCart className="h-5 w-5" />
      {numItemsInCart > 0 && (
        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-white dark:text-black">
          {numItemsInCart}
        </span>
      )}
    </Link>
  );
};

export default CartButton;
