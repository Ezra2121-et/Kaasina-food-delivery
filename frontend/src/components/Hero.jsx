import { Link } from "react-router-dom";
import { Button } from "./ui/ui/button";

export default function Hero() {
  return (
    <div className="relative overflow-hidden rounded-2xl text-white">
      <img src="https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1887&auto=format&fit=crop" alt="Gondar cafe" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative py-24 text-center px-6">
        <h1 className="text-5xl font-bold tracking-tight">Gondar's favorite cafes, delivered</h1>
        <p className="mt-4 text-lg text-white/90">Order from local Gondar cafes and restaurants. Fast delivery, fresh food.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/menu">
            <Button size="lg" className="bg-brand hover:bg-brand.dark">Order Now</Button>
          </Link>
          <Link to="/menu">
            <Button size="lg" variant="secondary">Browse Menu</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
