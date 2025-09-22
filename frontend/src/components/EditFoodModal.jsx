import { useState } from "react";
import Button from "./Button";

export default function EditFoodModal({ food, onSave, onCancel }) {
  const [form, setForm] = useState(food);

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const handleSave = () => {
    if(!form.name || !form.price) return alert("Name and price are required");
    onSave({...form, price: parseFloat(form.price)});
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-96 shadow-lg space-y-4">
        <h3 className="text-xl font-bold">Edit Food</h3>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Food Name" className="w-full border rounded px-3 py-2" />
        <input name="description" value={form.description} onChange={handleChange} placeholder="Description" className="w-full border rounded px-3 py-2" />
        <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="Price" className="w-full border rounded px-3 py-2" />
        <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" className="w-full border rounded px-3 py-2" />
        <div className="flex justify-end gap-2">
          <Button onClick={handleSave}>Save</Button>
          <Button onClick={onCancel} className="bg-gray-400 hover:bg-gray-500">Cancel</Button>
        </div>
      </div>
    </div>
  );
}
