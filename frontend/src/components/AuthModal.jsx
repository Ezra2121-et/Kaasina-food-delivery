import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/ui/dialog";
import { Input } from "./ui/ui/input";
import { Button } from "./ui/ui/button";
import { useToast } from "./hooks/use-toast";
import { AuthApi } from "@/lib/api";

export default function AuthModal() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const [form, setForm] = useState({ name: "", phone: "", password: "" });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "login") {
        await AuthApi.login(form.phone, form.password);
        toast({ title: "Welcome back" });
      } else {
        await AuthApi.register(form.name, form.phone, form.password);
        toast({ title: "Account created" });
      }
      setOpen(false);
    } catch (err) {
      toast({ title: "Error", description: err?.response?.data?.message || err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Login</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">{mode === "login" ? "Welcome back" : "Create account"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          {mode === "register" && (
            <Input placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          )}
          <Input placeholder="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          <Input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <div className="flex justify-between items-center">
            <Button type="submit" className="w-full" disabled={loading}>{loading ? "Please wait..." : (mode === "login" ? "Sign in" : "Create account")}</Button>
          </div>
          <Button type="button" variant="link" className="w-full" onClick={() => setMode(mode === "login" ? "register" : "login")}>
            {mode === "login" ? "New here? Create an account" : "Already have an account? Sign in"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}


