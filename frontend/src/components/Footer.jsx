export default function Footer() {
  return (
    <footer className="mt-12 border-t bg-white/50 dark:bg-black/30">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8 text-sm text-gray-600 dark:text-gray-300">
        <div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">ካሲና</p>
          <p className="mt-3">Gondar's local cafes delivered fast.</p>
          <p className="mt-2">Fresh, affordable, and reliable.</p>
        </div>
        <div>
          <p className="font-semibold text-gray-900 dark:text-white">Explore</p>
          <ul className="mt-3 space-y-2">
            <li>Menu</li>
            <li>Order Tracking</li>
            <li>Admin</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-gray-900 dark:text-white">Service Areas</p>
          <ul className="mt-3 space-y-2">
            <li>Arada</li>
            <li>Piassa</li>
            <li>Fasil</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-gray-900 dark:text-white">Contact</p>
          <ul className="mt-3 space-y-2">
            <li>support@kaasina.app</li>
            <li>+251 9xx xxx xxx</li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-gray-500 dark:text-gray-400">© {new Date().getFullYear()} Kaasina • Gondar, Ethiopia</div>
    </footer>
  );
}


