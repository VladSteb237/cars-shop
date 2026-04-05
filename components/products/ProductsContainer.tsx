import { fetchAllProducts } from "@/utils/actions";
import React from "react";
import Link from "next/link";
import { LayoutGrid, LayoutList } from "lucide-react";
import { Separator } from "../ui/separator";
import ProductsGrid from "./ProductsGrid";
import ProductsList from "./ProductsList";
import { cn } from "@/lib/utils";

const ProductsContainer = async ({
  layout,
  search,
}: {
  layout: string;
  search: string;
}) => {
  const products = await fetchAllProducts({ search });
  const totalProducts = products.length;
  const searchTerm = search ? `&search=${search}` : "";

  return (
    <React.Fragment>
      {/* HEADER */}
      <section>
        <div className="flex justify-between items-center">
          <h4 className="font-medium text-lg">
            {totalProducts} Product{totalProducts > 1 && "s"}
          </h4>
          <div className="flex gap-x-4">
            <Link
              href={`/products?layout=grid${searchTerm}`}
              className={cn(
                "inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-sm transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                layout === "grid"
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted hover:text-foreground",
              )}>
              <LayoutGrid className="h-4 w-4" />
            </Link>
            <Link
              href={`/products?layout=list${searchTerm}`}
              className={cn(
                "inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-sm transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                layout === "list"
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted hover:text-foreground",
              )}>
              <LayoutList className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <Separator className="mt-4" />
      </section>
      {/* PRODUCTS */}
      <div>
        {totalProducts === 0 ? (
          <h5 className="text-2xl mt-16">
            Sorry, no products matched your search...
          </h5>
        ) : layout === "grid" ? (
          <ProductsGrid products={products} />
        ) : (
          <ProductsList products={products} />
        )}
      </div>
    </React.Fragment>
  );
};

export default ProductsContainer;
