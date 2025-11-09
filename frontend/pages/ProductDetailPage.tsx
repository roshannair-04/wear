import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import ProductCard from "../components/ProductCard";
import { useToast } from "@/components/ui/use-toast";
import { formatPrice, calculateDiscount } from "../lib/utils";
import { useBackend } from "../lib/backend";
import backend from "~backend/client";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const authBackend = useBackend();

  const { data: product } = useQuery({
    queryKey: ["product", id],
    queryFn: () => backend.product.get({ id: Number(id) }),
    enabled: !!id,
  });

  const { data: similarProducts } = useQuery({
    queryKey: ["products", product?.category, product?.gender],
    queryFn: () =>
      backend.product.list({
        category: product?.category,
        gender: product?.gender,
        limit: 4,
      }),
    enabled: !!product,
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

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16">
        <p className="text-center">Loading...</p>
      </div>
    );
  }

  const hasDiscount = product.discount > 0;
  const finalPrice = hasDiscount
    ? calculateDiscount(product.price, product.discount)
    : product.price;
  const showTopsBadge = product.category === "Tops";

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back
      </Button>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/5 flex items-center justify-center">
            <div className="text-white text-8xl font-black tracking-wider transform -rotate-6">
              WEAR
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex gap-2 mb-2">
              {product.isNew && <Badge className="bg-primary">New</Badge>}
              {product.isBestseller && <Badge className="bg-orange-500">Bestseller</Badge>}
              {showTopsBadge && <Badge className="bg-green-600">15% OFF</Badge>}
            </div>
            <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
            <p className="text-muted-foreground">
              {product.gender} • {product.category} • {product.subCategory}
            </p>
          </div>

          <Separator />

          <div>
            <div className="flex items-center gap-4 mb-2">
              <span className="text-3xl font-bold">{formatPrice(finalPrice)}</span>
              {hasDiscount && (
                <>
                  <span className="text-xl text-muted-foreground line-through">
                    {formatPrice(product.price)}
                  </span>
                  <Badge variant="secondary">{product.discount}% OFF</Badge>
                </>
              )}
            </div>
            <p className="text-sm text-muted-foreground">Inclusive of all taxes</p>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-muted-foreground">{product.description}</p>
          </div>

          <Separator />

          <div>
            <p className="text-sm mb-2">
              <span className="font-semibold">Stock:</span>{" "}
              {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
            </p>
          </div>

          <Button
            size="lg"
            className="w-full"
            onClick={() => handleAddToCart(product.id)}
            disabled={product.stock === 0}
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
          </Button>
        </div>
      </div>

      {similarProducts && similarProducts.products.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6">Similar Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similarProducts.products
              .filter((p) => p.id !== product.id)
              .slice(0, 4)
              .map((p) => (
                <ProductCard key={p.id} product={p} onAddToCart={handleAddToCart} />
              ))}
          </div>
        </section>
      )}
    </div>
  );
}
