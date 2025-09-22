import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/ui/button";

export default function Cart() {
  const { cart, removeFromCart, addToCart } = useCart();

  const updateQty = (id, qty) => {
    if (qty < 1) return;
    const item = cart.find(i => i.id === id);
    const diff = qty - item.qty;
    if (diff > 0) {
      for (let i = 0; i < diff; i++) addToCart(item);
    } else {
      for (let i = 0; i < -diff; i++) removeFromCart(id);
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-muted-foreground">Your cart is empty</p>
      ) : (
        <div className="space-y-4">
          {cart.map(item => (
            <CartItem key={item.id} item={item} onUpdate={updateQty} onRemove={removeFromCart} />
          ))}
          <div className="flex justify-between font-bold text-lg mt-4">
            <span>Total</span>
            <span>{total} Birr</span>
          </div>
          <Link to="/checkout">
            <Button className="w-full mt-4 bg-accent text-accent-foreground hover:opacity-90">Proceed to Checkout</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
