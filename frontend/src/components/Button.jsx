export default function Button({ children, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`bg-red-500 text-white px-5 py-2 rounded-xl hover:bg-red-600 transition ${className}`}
    >
      {children}
    </button>
  );
}
