export default function CartItem({ item, onUpdate, onRemove }) {
  return (
    <div className="flex justify-between items-center bg-card text-card-foreground p-4 rounded-lg shadow border border-border">
      <div>
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-sm text-muted-foreground">{item.price} Birr</p>
      </div>
      <div className="flex items-center gap-2">
        <input 
          type="number" 
          min="1" 
          value={item.qty} 
          onChange={(e) => onUpdate(item.id, parseInt(e.target.value))}
          className="w-16 border border-input bg-background text-foreground rounded p-1 text-center"
        />
        <button onClick={() => onRemove(item.id)} className="text-accent hover:opacity-80">Remove</button>
      </div>
    </div>
  );
}
