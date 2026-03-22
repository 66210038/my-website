import { useState } from "react";

export default function Relax() {
  const messages = [
    "🐱 You’re pawsome!",
    "💗 Keep going, hooman!",
    "🐾 One paw at a time",
    "😽 I believe in mew",
    "💤 Rest, then conquer",
    "🐈 You’ve got this!",
    "🌸 Soft but strong",
    "🧶 You’re doing great",
    "☀️ Shine like a sun-cat",
    "💞 Proud of mew",
  ];

  const [msg, setMsg] = useState("");

  const getMessage = () => {
    const random = Math.floor(Math.random() * messages.length);
    setMsg(messages[random]);
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-md text-center">
      <h1 className="text-2xl mb-4">💤 โหมดฮีลใจ</h1>

      <button
        onClick={getMessage}
        className="bg-pink-500 text-white px-6 py-2 rounded"
      >
        ขอพลังใจ ✨
      </button>

      {msg && (
        <p className="mt-4 text-lg text-pink-500">{msg}</p>
      )}
    </div>
  );
}