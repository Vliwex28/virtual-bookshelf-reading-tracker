import { Link } from "react-router-dom";
import { BookOpenIcon, PlusIcon } from "@heroicons/react/24/solid";

export default function Header() {
  return (
    <header className="w-full bg-slate-900/40 backdrop-blur-md border-b border-teal-400/40 shadow-lg">
      <div className="max-w-5xl mx-auto flex items-center justify-between p-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-teal-300 font-bold text-xl hover:text-teal-200 transition"
        >
          <BookOpenIcon className="w-6 h-6 text-teal-300" />
          Virtual Bookshelf
        </Link>

        <Link
          to="/books/new"
          className="flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-md transition"
        >
          <PlusIcon className="w-5 h-5" />
          Додати книгу
        </Link>
      </div>
    </header>
  );
}
