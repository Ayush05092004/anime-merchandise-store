
import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingCart, Menu, X, Package, User, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";

export function Navbar() {
  const isMobile = useIsMobile();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container flex items-center justify-between h-16 px-4 mx-auto md:px-6">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gradient-red">BANKAI-BOX</span>
          </Link>

          {!isMobile && (
            <div className="hidden md:flex items-center gap-6">
              <Link to="/products" className="text-muted-foreground hover:text-foreground transition-colors">
                All Products
              </Link>
              <Link to="/products/manga" className="text-muted-foreground hover:text-foreground transition-colors">
                Manga
              </Link>
              <Link to="/products/figures" className="text-muted-foreground hover:text-foreground transition-colors">
                Figures
              </Link>
              <Link to="/products/accessories" className="text-muted-foreground hover:text-foreground transition-colors">
                Accessories
              </Link>
              <Link to="/products/clothing" className="text-muted-foreground hover:text-foreground transition-colors">
                Clothing
              </Link>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-foreground">
            <Search className="w-5 h-5" />
          </Button>
          
          <Link to="/orders">
            <Button variant="ghost" size="icon" className="text-foreground">
              <Package className="w-5 h-5" />
            </Button>
          </Link>
          
          <Link to="/cart">
            <Button variant="ghost" size="icon" className="text-foreground relative">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-anime-red text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>

          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-foreground">
                  <User className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem className="font-medium" disabled>
                  {user?.name}
                </DropdownMenuItem>
                {isAdmin && (
                  <DropdownMenuItem onClick={() => navigate("/admin")}>
                    Admin Panel
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={handleLogout}>
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link to="/login">
              <Button variant="ghost" size="icon" className="text-foreground">
                <LogIn className="w-5 h-5" />
              </Button>
            </Link>
          )}
          
          {isMobile && (
            <Button variant="ghost" size="icon" onClick={toggleMenu}>
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          )}
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-x-0 top-16 bg-background border-b border-border pb-6 px-6 md:hidden transition-all duration-300 ease-in-out",
          isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        )}
      >
        <div className="flex flex-col space-y-4 pt-4">
          <Link to="/products" className="text-foreground py-2 hover:text-anime-red transition-colors" onClick={toggleMenu}>
            All Products
          </Link>
          <Link to="/products/manga" className="text-foreground py-2 hover:text-anime-red transition-colors" onClick={toggleMenu}>
            Manga
          </Link>
          <Link to="/products/figures" className="text-foreground py-2 hover:text-anime-red transition-colors" onClick={toggleMenu}>
            Figures
          </Link>
          <Link to="/products/accessories" className="text-foreground py-2 hover:text-anime-red transition-colors" onClick={toggleMenu}>
            Accessories
          </Link>
          <Link to="/products/clothing" className="text-foreground py-2 hover:text-anime-red transition-colors" onClick={toggleMenu}>
            Clothing
          </Link>
          <Link to="/orders" className="text-foreground py-2 hover:text-anime-red transition-colors" onClick={toggleMenu}>
            My Orders
          </Link>
          {isAdmin && (
            <Link to="/admin" className="text-foreground py-2 hover:text-anime-red transition-colors" onClick={toggleMenu}>
              Admin Panel
            </Link>
          )}
          {isAuthenticated ? (
            <button 
              onClick={() => { handleLogout(); toggleMenu(); }}
              className="text-left text-foreground py-2 hover:text-anime-red transition-colors"
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="text-foreground py-2 hover:text-anime-red transition-colors" onClick={toggleMenu}>
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
