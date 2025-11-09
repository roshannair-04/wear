import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ProductCard from "../components/ProductCard";
import { useToast } from "@/components/ui/use-toast";
import { useBackend } from "../lib/backend";
import backend from "~backend/client";

export default function ProductsPage() {
  const { gender } = useParams<{ gender: string }>();
  const { toast } = useToast();
  const authBackend = useBackend();

  const [category, setCategory] = useState<string>("all");
  const [subCategory, setSubCategory] = useState<string>("all");

  const { data: productsData } = useQuery({
    queryKey: ["products", gender, category !== "all" ? category : undefined],
    queryFn: () =>
      backend.product.list({
        gender,
        category: category !== "all" ? category : undefined,
      }),
  });

  const handleAddToCart = async (productId: number) => {
    try {
      await authBackend.cart.add({ productId, quantity: 1 });
      toast({
        title: "Added to cart",
        description: "Product has been added to your cart",
      });
    } catch (error) {
      console.error("Failed to add to cart:", error);
      toast({
        title: "Error",
        description: "Failed to add product to cart",
        variant: "destructive",
      });
    }
  };

  const filteredProducts =
    productsData?.products.filter(
      (p) => subCategory === "all" || p.subCategory === subCategory
    ) || [];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">{gender}</h1>
        <p className="text-muted-foreground">
          {filteredProducts.length} products available
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 space-y-6">
          <div>
            <h3 className="font-semibold mb-3 flex items-center">
              <Filter className="mr-2 h-4 w-4" /> Filters
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Tops">Tops</SelectItem>
                    <SelectItem value="Bottoms">Bottoms</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Type</label>
                <Select value={subCategory} onValueChange={setSubCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {category === "Tops" || category === "all" ? (
                      <>
                        <SelectItem value="Half-Sleeve">Half-Sleeve</SelectItem>
                        <SelectItem value="Full-Sleeve">Full-Sleeve</SelectItem>
                        <SelectItem value="Sweatshirt">Sweatshirt</SelectItem>
                      </>
                    ) : null}
                    {category === "Bottoms" || category === "all" ? (
                      <>
                        <SelectItem value="Jeans">Jeans</SelectItem>
                        <SelectItem value="Shorts">Shorts</SelectItem>
                        <SelectItem value="Cargos">Cargos</SelectItem>
                        <SelectItem value="Tracks">Tracks</SelectItem>
                      </>
                    ) : null}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No products found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
