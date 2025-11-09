import { Link } from "react-router-dom";
import { ShoppingCart, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/clerk-react";
import { useBackend } from "../lib/backend";

export default function Header() {
  const { isSignedIn, user } = useUser();
  const backend = useBackend();

  const { data: cartData } = useQuery({
    queryKey: ["cart"],
    queryFn: () => backend.cart.list(),
    enabled: isSignedIn,
  });

  const cartItemCount = cartData?.items.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <h1 className="text-3xl font-black tracking-tight">WEAR</h1>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/products/Men" className="text-sm font-medium transition-colors hover:text-primary">
              Men
            </Link>
            <Link to="/products/Women" className="text-sm font-medium transition-colors hover:text-primary">
              Women
            </Link>
            <Link to="/products/Boys" className="text-sm font-medium transition-colors hover:text-primary">
              Boys
            </Link>
            <Link to="/products/Girls" className="text-sm font-medium transition-colors hover:text-primary">
              Girls
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            {isSignedIn ? (
              <>
                <Link to="/orders">
                  <Button variant="ghost" size="sm">
                    Orders
                  </Button>
                </Link>
                <Link to="/admin">
                  <Button variant="ghost" size="sm">
                    Admin
                  </Button>
                </Link>
                <Link to="/cart" className="relative">
                  <Button variant="ghost" size="icon">
                    <ShoppingCart className="h-5 w-5" />
                    {cartItemCount > 0 && (
                      <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center">
                        {cartItemCount}
                      </span>
                    )}
                  </Button>
                </Link>
                <UserButton afterSignOutUrl="/" />
              </>
            ) : (
              <>
                <SignInButton mode="modal">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button size="sm">Sign Up</Button>
                </SignUpButton>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
