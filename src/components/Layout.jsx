import Header from "./Header.jsx";

export default function Layout({ children }) {
  return (
    <div className="relative min-h-screen">
      <div className="absolute top-0 left-0 w-64 opacity-50 pointer-events-none select-none z-[999]">
        <img
          src="/images/decor-left.jpg"
          alt="book decor"
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="relative z-30 min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 w-full flex justify-center px-4 py-6">
          <div className="w-full max-w-3xl">
            <div className="space-y-6 bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl border">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
