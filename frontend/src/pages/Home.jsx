import Hero from "../components/Hero";
import { Card } from "../components/ui/ui/card";
import { Badge } from "../components/ui/ui/badge";
import FoodCard from "../components/FoodCard";

const FEATURED_FOODS = [
  { id: 1, name: "Shiro", description: "Traditional spicy chickpea stew.", price: 80, image: "https://i.imgur.com/0umadnY.jpg" },
  { id: 2, name: "Doro Wat", description: "Chicken stew with boiled egg.", price: 150, image: "https://i.imgur.com/lHLX6bJ.jpg" },
  { id: 3, name: "Injera Combo", description: "Assorted wot with injera.", price: 200, image: "https://i.imgur.com/8Km9tLL.jpg" },
];

export default function Home() {
  return (
    <div className="space-y-16">

      {/* Hero Section */}
      <Hero />

      {/* Highlights Section */}
      <section className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-2">Fresh Ingredients</h3>
          <p className="text-gray-600">We only use high-quality local ingredients in every dish.</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
          <p className="text-gray-600">Your order reaches you hot and on time, every time.</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-2">Secure Payment</h3>
          <p className="text-gray-600">Pay safely with Telebirr, CBE, or other trusted Ethiopian payment systems.</p>
        </Card>
      </section>

      {/* Featured Dishes */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Featured Dishes</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {FEATURED_FOODS.map(food => (
            <FoodCard key={food.id} food={food} addToCart={() => alert("Add to cart")} />
          ))}
        </div>
      </section>
    </div>
  );
}
