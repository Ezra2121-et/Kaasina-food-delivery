import { Card } from "./ui/ui/card";
import { Button } from "./ui/ui/button";

export default function FoodCard({ food, addToCart }) {
  return (
    <Card className="overflow-hidden card-hover">
      <img src={food.image} alt={food.name} className="w-full h-44 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{food.name}</h3>
        <p className="text-gray-600 text-sm line-clamp-2">{food.description}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="text-red-500 font-bold">{food.price} Birr</span>
          <Button onClick={() => addToCart(food)} size="sm">Add</Button>
        </div>
      </div>
    </Card>
  )
}
