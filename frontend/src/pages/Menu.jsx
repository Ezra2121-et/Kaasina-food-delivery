import { useEffect, useMemo, useState } from "react";
import FoodCard from "../components/FoodCard";
import { useCart } from "../context/CartContext";
import SearchBar from "../components/SearchBar";
import { Card } from "../components/ui/ui/card";
import { FoodsApi } from "@/lib/api";

export default function Menu({ selectedCampus }) {
  const { addToCart } = useCart();
  const [search, setSearch] = useState("");

  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    FoodsApi.list().then(setFoods).finally(()=>setLoading(false));
  }, []);

  // Filter by search and selected campus
  const filteredFoods = useMemo(() => foods.filter(food =>
    food.name.toLowerCase().includes(search.toLowerCase())
  ), [foods, search]);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-3xl font-bold">Menu {selectedCampus ? `- ${selectedCampus}` : ""}</h2>
      </div>
      <Card className="p-4 mb-6">
        <SearchBar value={search} onChange={e => setSearch(e.target.value)} />
      </Card>
      {loading ? (
        <p>Loading...</p>
      ) : filteredFoods.length === 0 ? (
        <p className="text-gray-600">No dishes available for this campus or search term.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredFoods.map(food => (
            <FoodCard key={food._id} food={{...food, id: food._id}} addToCart={() => addToCart({...food, id: food._id})} />
          ))}
        </div>
      )}
    </div>
  );
}
