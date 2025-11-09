import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "../components/ProductCard";
import { useToast } from "@/components/ui/use-toast";
import { useBackend } from "../lib/backend";
import backend from "~backend/client";

export default function HomePage() {
  const { toast } = useToast();
  const authBackend = useBackend();

  const { data: newArrivals } = useQuery({
    queryKey: ["products", "new"],
    queryFn: () => backend.product.list({ isNew: true, limit: 8 }),
  });

  const { data: bestsellers } = useQuery({
    queryKey: ["products", "bestsellers"],
    queryFn: () => backend.product.list({ isBestseller: true, limit: 8 }),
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

  return (
    <div>
      <section className="relative h-[600px] flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920')] bg-cover bg-center opacity-20" />
        <div className="relative text-center space-y-6 px-4">
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter">WEAR</h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Modern streetwear for everyone. Quality clothing at prices that don't break the bank.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/products/Men">
              <Button size="lg" className="text-lg px-8">
                Shop Men <ArrowRight className="ml-2" />
              </Button>
            </Link>
            <Link to="/products/Women">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Shop Women <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold">New Arrivals</h2>
            <p className="text-muted-foreground mt-1">Fresh styles just dropped</p>
          </div>
          <Link to="/products/Men">
            <Button variant="ghost">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals?.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </section>

      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold">Bestsellers</h2>
              <p className="text-muted-foreground mt-1">Customer favorites</p>
            </div>
            <Link to="/products/Women">
              <Button variant="ghost">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellers?.products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Men", "Women", "Boys", "Girls"].map((category) => (
            <Link key={category} to={`/products/${category}`}>
              <div className="relative aspect-square group overflow-hidden rounded-lg bg-muted">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 group-hover:from-primary/30 group-hover:to-primary/10 transition-all" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-3xl font-black text-foreground">{category}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
