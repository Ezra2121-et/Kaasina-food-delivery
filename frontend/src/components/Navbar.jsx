import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Button } from "./ui/ui/button";
import { Input } from "./ui/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/ui/sheet";
import { ShoppingCart, Search } from "lucide-react";
import AuthModal from "./AuthModal";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { cart, removeFromCart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav className="bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center py-3 px-4 gap-3">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-2xl font-bold text-red-500">ካሲና</Link>
          <div className="hidden md:flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input className="pl-9 w-64" placeholder="Search dishes..." />
            </div>
            <Link to="/menu" className="text-sm text-gray-600 hover:text-gray-900">Menu</Link>
            <Link to="/admin" className="text-sm text-gray-600 hover:text-gray-900">Admin</Link>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <AuthModal />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="secondary" className="relative">
                <ShoppingCart className="h-4 w-4" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{totalItems}</span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-md">
              <SheetHeader>
                <SheetTitle>Your Cart</SheetTitle>
              </SheetHeader>
              <div className="mt-4 space-y-3">
                {cart.length === 0 ? (
                  <p className="text-sm text-gray-500">No items yet.</p>
                ) : (
                  cart.map((i, idx) => (
                    <div key={idx} className="flex items-center justify-between border-b pb-3">
                      <div>
                        <p className="font-medium">{i.name}</p>
                        <p className="text-sm text-gray-500">x{i.qty} • ${i.price}</p>
                      </div>
                      <Button size="sm" variant="ghost" onClick={() => removeFromCart(i.id)}>Remove</Button>
                    </div>
                  ))
                )}
              </div>
              <div className="mt-6 flex justify-between items-center">
                <span className="font-semibold">Subtotal</span>
                <span className="font-semibold">${cart.reduce((s, i) => s + i.price * i.qty, 0).toFixed(2)}</span>
              </div>
              <div className="mt-4">
                <Link to="/checkout">
                  <Button className="w-full">Checkout</Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
