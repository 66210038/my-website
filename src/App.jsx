import { Link, Route, Routes } from "react-router-dom";
import Pomodoro from "./Pomodoro";
import Todo from "./Todo";
import Relax from "./Relax";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 bg-pink-50">

      <header className="px-4 py-6 bg-white border-b border-pink-200">
        <div className="flex items-center justify-between mx-auto max-w-5xl">
          <h1 className="text-2xl font-bold text-pink-500">
            🐱 My Meow Task
          </h1>

          <nav className="space-x-6 text-sm font-medium">
            <Link to="/" className="hover:text-pink-500">🍅 Pomodoro</Link>
            <Link to="/todo" className="hover:text-pink-500">📝 To-Do</Link>
            <Link to="/relax" className="hover:text-pink-500">💗 Relax</Link>
          </nav>
        </div>
      </header>

      <main className="flex items-center justify-center flex-grow p-6">
        <Routes>
          <Route path="/" element={<Pomodoro />} />
          <Route path="/todo" element={<Todo />} />
          <Route path="/relax" element={<Relax />} />
        </Routes>
      </main>

      <footer className="py-6 bg-white border-t border-pink-200 text-center text-sm text-gray-400">
        Made with 💗 by Prarawi 66210038
      </footer>

    </div>
  );
}