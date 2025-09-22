import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card } from "../components/ui/ui/card";
import { OrdersApi } from "@/lib/api";

const STATUS_LABELS = {
  placed: "Order placed",
  preparing: "Preparing",
  on_the_way: "On the way",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default function Track() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    let timer;
    const load = () => OrdersApi.getById(id).then(setOrder).catch(()=>{});
    load();
    timer = setInterval(load, 5000);
    return () => clearInterval(timer);
  }, [id]);

  if (!order) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Track your order</h2>
      <Card className="p-4">
        <p className="font-semibold">{order.customerName} ({order.customerPhone})</p>
        <p className="text-sm text-gray-500">{order.address}</p>
        <p className="mt-2">Status: <span className="font-semibold">{STATUS_LABELS[order.status]}</span></p>
        <p className="text-sm mt-2">Items: {order.items.map(i => `${i.qty}x ${i.name}`).join(', ')}</p>
        <p className="mt-2 font-semibold">Total: {order.total} Birr</p>
      </Card>
    </div>
  );
}


