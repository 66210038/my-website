import { useState, useEffect } from "react";

const KEY = "todo_tasks";

export default function Todo() {

  const [text, setText] = useState("");
  const [tasks, setTasks] = useState([]);

  const [hasDeadline, setHasDeadline] = useState(false);
  const [date, setDate] = useState("");

  // 📥 LOAD (ครั้งแรก)
  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  // 💾 SAVE ทุกครั้งที่ tasks เปลี่ยน
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  }, [tasks]);

  // ➕ เพิ่มงาน
  const addTask = () => {
    if (!text.trim()) return;

    const newTask = {
      id: Date.now(),
      text,
      status: "not",
      deadline: hasDeadline && date ? date : null
    };

    setTasks([...tasks, newTask]);

    setText("");
    setDate("");
  };

  // ❌ ลบงาน
  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // 🔄 เปลี่ยนสถานะ
  const changeStatus = (id, newStatus) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, status: newStatus } : t
    ));
  };

  // ⭐ ย้ายลำดับ
  const movePriority = (index, dir) => {
    const unfinished = tasks.filter(t => t.status !== "finish");
    const finished = tasks.filter(t => t.status === "finish");

    const newList = [...unfinished];
    const swapIndex = index + dir;

    if (swapIndex < 0 || swapIndex >= newList.length) return;

    [newList[index], newList[swapIndex]] =
      [newList[swapIndex], newList[index]];

    setTasks([...newList, ...finished]);
  };

  const priority = tasks.filter(t => t.status !== "finish");

  // 🎨 สี deadline
  const getUrgencyColor = (deadline) => {
    if (!deadline) return "bg-pink-50";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const due = new Date(deadline);
    due.setHours(0, 0, 0, 0);

    const diff = (due - today) / (1000 * 60 * 60 * 24);

    if (diff <= 0) return "bg-red-300";
    if (diff === 1) return "bg-orange-200";
    if (diff === 2) return "bg-yellow-200";

    return "bg-pink-50";
  };

  return (
    <div className="flex gap-6">

      {/* PROGRESS */}
      <div className="bg-white p-4 rounded-xl shadow w-72">
        <h2 className="text-xl mb-3">Progress</h2>

        {tasks.map(t => (
          <div key={t.id} className="mb-2 p-2 bg-pink-50 rounded">

            <div className="flex justify-between">
              <span>{t.text}</span>

              <button
                onClick={() => deleteTask(t.id)}
                className="text-red-500"
              >
                ❌
              </button>
            </div>

            {t.deadline && (
              <p className="text-xs text-gray-500">
                📅 {t.deadline}
              </p>
            )}

            <div className="flex gap-1 mt-1">

              <button
                onClick={() => changeStatus(t.id, "not")}
                className={`px-2 rounded ${t.status === "not" ? "bg-gray-400" : "bg-gray-200"}`}
              >
                Not start
              </button>

              <button
                onClick={() => changeStatus(t.id, "process")}
                className={`px-2 rounded ${t.status === "process" ? "bg-pink-400" : "bg-pink-200"}`}
              >
                In process
              </button>

              <button
                onClick={() => changeStatus(t.id, "finish")}
                className={`px-2 rounded ${t.status === "finish" ? "bg-green-400" : "bg-green-200"}`}
              >
                Done
              </button>

            </div>

          </div>
        ))}
      </div>

      {/* INPUT */}
      <div className="bg-white p-4 rounded-xl shadow w-72">
        <h2 className="text-xl mb-3">To-Do</h2>

        <input
          value={text}
          onChange={e => setText(e.target.value)}
          className="border w-full mb-2 px-2 py-1"
          placeholder="New task..."
        />

        <p className="text-sm">Deadline?</p>

        <label>
          <input
            type="radio"
            checked={hasDeadline}
            onChange={() => setHasDeadline(true)}
          /> Yes
        </label>

        <label className="ml-2">
          <input
            type="radio"
            checked={!hasDeadline}
            onChange={() => setHasDeadline(false)}
          /> No
        </label>

        {hasDeadline && (
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="border w-full mt-2"
          />
        )}

        <button
          onClick={addTask}
          className="bg-pink-500 text-white w-full mt-3 py-1 rounded"
        >
          Add 🐱
        </button>
      </div>

      {/* PRIORITY */}
      <div className="bg-white p-4 rounded-xl shadow w-72">
        <h2 className="text-xl mb-3">Priority</h2>

        {priority.length === 0 && <p>ไม่มีงาน</p>}

        {priority.map((t, i) => (
          <div
            key={t.id}
            className={`flex justify-between mb-2 p-2 rounded ${getUrgencyColor(t.deadline)}`}
          >

            <span>{i + 1}. {t.text}</span>

            <div className="flex gap-1">

              <button
                onClick={() => movePriority(i, -1)}
                className="bg-gray-300 px-2 rounded"
              >↑</button>

              <button
                onClick={() => movePriority(i, 1)}
                className="bg-gray-300 px-2 rounded"
              >↓</button>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
}