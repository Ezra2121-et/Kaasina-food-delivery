import { useCart } from "../context/CartContext";
import { Button } from "../components/ui/ui/button";
import { Input } from "../components/ui/ui/input";
import { Card } from "../components/ui/ui/card";
import { useToast } from "../components/hooks/use-toast";
import { OrdersApi } from "@/lib/api";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", address: "" });

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const { toast } = useToast();

  const handleSubmit = async () => {
    try {
      const created = await OrdersApi.create({
        customerName: form.name,
        customerPhone: form.phone,
        address: form.address,
        items: cart.map(i => ({ name: i.name, qty: i.qty, price: i.price })),
        paymentMethod: "cod",
      });
      toast({ title: "Order placed successfully" });
      clearCart();
      navigate(`/track/${created._id}`);
    } catch (err) {
      toast({ title: "Error placing order", description: err?.response?.data?.message || err.message, variant: "destructive" });
    }
  };

  return (
    <div>
      <h2 className="text-3xl color-red-500 font-bold mb-6">Checkout</h2>
      <Card className="p-6 max-w-md space-y-4">
        <Input name="name" onChange={handleChange} placeholder="Your Name" />
        <Input name="phone" onChange={handleChange} placeholder="Phone Number" />
        <Input name="address" onChange={handleChange} placeholder="Delivery Address" />
        <p className="font-bold">Total: {total} Birr</p>
        <Button onClick={handleSubmit} className="w-full">Place Order</Button>
      </Card>
    </div>
  );
}
