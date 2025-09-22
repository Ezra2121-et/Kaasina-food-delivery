import { useEffect, useState } from "react";
import { Card } from "../components/ui/ui/card";
import { Button } from "../components/ui/ui/button";
import { OrdersApi, AuthApi, FoodsApi, CustomersApi } from "@/lib/api";
import { useToast } from "../components/hooks/use-toast";
// Note: We don't hard-redirect non-admins here to make testing easier.

export default function Admin() {
  const { toast } = useToast();
  const [tab, setTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [foods, setFoods] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      OrdersApi.adminList(),
      FoodsApi.list(),
      CustomersApi.list(),
    ])
      .then(([o, f, c]) => { setOrders(o); setFoods(f); setCustomers(c); })
      .catch((e) => toast({ title: "Error", description: e.message, variant: "destructive" }))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const updated = await OrdersApi.updateStatus(id, status);
      setOrders(prev => prev.map(o => o._id === id ? updated : o));
      toast({ title: "Updated order status" });
    } catch (e) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    }
  };

  const statusOptions = ["placed", "preparing", "on_the_way", "delivered", "cancelled"];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Admin Dashboard</h2>
      <div className="flex gap-2 mb-4">
        <button className={`px-3 py-1 rounded ${tab==='orders'?'bg-black text-white':'bg-gray-100'}`} onClick={()=>setTab('orders')}>Orders</button>
        <button className={`px-3 py-1 rounded ${tab==='foods'?'bg-black text-white':'bg-gray-100'}`} onClick={()=>setTab('foods')}>Foods</button>
        <button className={`px-3 py-1 rounded ${tab==='customers'?'bg-black text-white':'bg-gray-100'}`} onClick={()=>setTab('customers')}>Customers</button>
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          {tab === 'orders' && (
            <div className="space-y-4">
              {orders.map(order => (
                <Card key={order._id} className="p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <p className="font-semibold">{order.customerName} ({order.customerPhone})</p>
                      <p className="text-sm text-gray-500">{order.address}</p>
                      <p className="text-sm mt-1">Items: {order.items.map(i => `${i.qty}x ${i.name}`).join(", ")}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold mr-2">{order.total} Birr</span>
                      <select className="border rounded px-2 py-1" value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)}>
                        {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
          {tab === 'foods' && (
            <FoodsManager foods={foods} setFoods={setFoods} />
          )}
          {tab === 'customers' && (
            <div className="space-y-3">
              {customers.map(c => (
                <Card key={c._id} className="p-4">
                  <p className="font-semibold">{c.name} ({c._id})</p>
                  <p className="text-sm text-gray-500">{c.address}</p>
                  <p className="text-sm">Orders: {c.ordersCount} • Spent: {c.totalSpent} Birr</p>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FoodsManager({ foods, setFoods }) {
  const [form, setForm] = useState({ name: "", description: "", price: "", image: "" });

  const create = async () => {
    const created = await FoodsApi.create({ ...form, price: Number(form.price) });
    setFoods([created, ...foods]);
    setForm({ name: "", description: "", price: "", image: "" });
  };

  const update = async (id, data) => {
    const updated = await FoodsApi.update(id, data);
    setFoods(foods.map(f => f._id === id ? updated : f));
  };

  const remove = async (id) => {
    await FoodsApi.remove(id);
    setFoods(foods.filter(f => f._id !== id));
  };

  return (
    <div>
      <Card className="p-4 mb-4 grid sm:grid-cols-2 gap-2">
        <input className="border rounded px-2 py-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input className="border rounded px-2 py-2" placeholder="Price" value={form.price} onChange={e=>setForm({...form, price:e.target.value})} />
        <input className="border rounded px-2 py-2 sm:col-span-2" placeholder="Image URL" value={form.image} onChange={e=>setForm({...form, image:e.target.value})} />
        <input className="border rounded px-2 py-2 sm:col-span-2" placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
        <div className="sm:col-span-2">
          <button className="px-4 py-2 rounded bg-black text-white" onClick={create}>Add Food</button>
        </div>
      </Card>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {foods.map(f => (
          <Card key={f._id} className="p-4 space-y-2">
            <img src={f.image || "https://via.placeholder.com/400x250?text=Food"} alt={f.name} className="w-full h-40 object-cover rounded" />
            <p className="font-semibold">{f.name}</p>
            <p className="text-sm text-gray-500">{f.description}</p>
            <p className="font-semibold">{f.price} Birr</p>
            <div className="flex gap-2">
              <button className="px-3 py-1 rounded bg-gray-100" onClick={()=>update(f._id, { available: !f.available })}>{f.available? 'Disable':'Enable'}</button>
              <button className="px-3 py-1 rounded bg-red-500 text-white" onClick={()=>remove(f._id)}>Delete</button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
