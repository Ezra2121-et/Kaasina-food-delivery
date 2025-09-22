import { Input } from "./ui/ui/input";
import { Search } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
      <Input 
        value={value}
        onChange={onChange}
        placeholder="Search menu..."
        className="pl-9"
      />
    </div>
  );
}
