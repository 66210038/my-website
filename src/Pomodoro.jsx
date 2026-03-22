import { useState, useEffect, useRef } from "react";

const KEY = "pomodoro";
const TASK_KEY = "todo_tasks"; // ⭐ key จาก Todo

export default function Pomodoro() {

  // ⭐ TASK STATE (ดึงจาก Todo)
  const [tasks, setTasks] = useState([]);

  // ⚙️ TEMP SETTING
  const [tempWork, setTempWork] = useState(25);
  const [tempBreak, setTempBreak] = useState(5);
  const [tempSet, setTempSet] = useState(3);

  // ✅ REAL SETTING
  const [workMin, setWorkMin] = useState(25);
  const [breakMin, setBreakMin] = useState(5);
  const [setTotal, setSetTotal] = useState(3);

  // ⏱ TIMER
  const [time, setTime] = useState(workMin * 60);
  const [mode, setMode] = useState("work");
  const [setNow, setSetNow] = useState(1);
  const [running, setRunning] = useState(false);

  const [selectedTask, setSelectedTask] = useState(null);

  // 🔥 FIX CLOSURE
  const modeRef = useRef(mode);
  const setNowRef = useRef(setNow);

  useEffect(() => { modeRef.current = mode }, [mode]);
  useEffect(() => { setNowRef.current = setNow }, [setNow]);

  // =====================================
  // 📥 LOAD TASK จาก Todo
  // =====================================
  useEffect(() => {
    const saved = localStorage.getItem(TASK_KEY);
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  // =====================================
  // 📥 LOAD TIMER STATE
  // =====================================
  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (!saved) return;

    const d = JSON.parse(saved);

    setWorkMin(d.workMin);
    setBreakMin(d.breakMin);
    setSetTotal(d.setTotal);
    setMode(d.mode);
    setSetNow(d.setNow);
    setSelectedTask(d.selectedTask);

    setTempWork(d.workMin);
    setTempBreak(d.breakMin);
    setTempSet(d.setTotal);

    if (d.running) {
      const diff = Math.floor((Date.now() - d.start) / 1000);
      const remain = d.time - diff;

      if (remain > 0) {
        setTime(remain);
        setRunning(true);
      }
    } else {
      setTime(d.time);
    }
  }, []);

  // =====================================
  // 💾 SAVE
  // =====================================
  useEffect(() => {
    localStorage.setItem(
      KEY,
      JSON.stringify({
        workMin,
        breakMin,
        setTotal,
        time,
        mode,
        setNow,
        running,
        selectedTask,
        start: running ? Date.now() : null
      })
    );
  }, [workMin, breakMin, setTotal, time, mode, setNow, running, selectedTask]);

  // =====================================
  // ⏱ COUNTDOWN
  // =====================================
  useEffect(() => {
    if (!running) return;

    const t = setInterval(() => {
      setTime(prev => {
        if (prev <= 1) {
          finishPhase();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(t);
  }, [running]);

  // =====================================
  // 🔁 PHASE CHANGE
  // =====================================
  const finishPhase = () => {

    const currentMode = modeRef.current;
    const currentSet = setNowRef.current;

    if (currentMode === "work") {

      setMode("break");
      setTime(breakMin * 60);

    } else {

      const nextSet = currentSet + 1;

      if (nextSet > setTotal) {

        setRunning(false);
        setMode("work");
        setSetNow(1);
        setTime(workMin * 60);

        alert("🍅 Done meow 🐱");

      } else {

        setSetNow(nextSet);
        setMode("work");
        setTime(workMin * 60);

      }
    }
  };

  const toggle = () => setRunning(!running);

  const reset = () => {
    setRunning(false);
    setMode("work");
    setSetNow(1);
    setTime(workMin * 60);
  };

  const applySetting = () => {
    setWorkMin(tempWork);
    setBreakMin(tempBreak);
    setSetTotal(tempSet);

    setMode("work");
    setSetNow(1);
    setTime(tempWork * 60);
    setRunning(false);
  };

  // ⏱ FORMAT
  const mm = String(Math.floor(time / 60)).padStart(2, "0");
  const ss = String(time % 60).padStart(2, "0");

  // ⭕ PROGRESS
  const total = mode === "work" ? workMin * 60 : breakMin * 60;
  const percent = time / total;

  const r = 110;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - percent);

  // ⭐ ACTIVE TASK
  const active = tasks.filter(t => t.status !== "finish");

  return (
    <div className="p-8 flex gap-10">

      {/* ⚙️ SETTING */}
      <div className="bg-white p-4 rounded-xl shadow w-64">

        <h2 className="text-xl mb-3">Setting</h2>

        <p>Work (min)</p>
        <input type="number"
          value={tempWork}
          onChange={e => setTempWork(Number(e.target.value))}
          className="border w-full mb-2" />

        <p>Break (min)</p>
        <input type="number"
          value={tempBreak}
          onChange={e => setTempBreak(Number(e.target.value))}
          className="border w-full mb-2" />

        <p>Repeat (set)</p>
        <input type="number"
          value={tempSet}
          onChange={e => setTempSet(Number(e.target.value))}
          className="border w-full mb-3" />

        <button
          onClick={applySetting}
          className="bg-gray-300 w-full py-2 rounded"
        >
          OK
        </button>

      </div>

      {/* ⏱ TIMER */}
      <div className="flex flex-col items-center">

        <div className="relative w-72 h-72">

          <svg width="288" height="288">
            <circle cx="144" cy="144" r={r}
              stroke="#eee" strokeWidth="15" fill="none" />

            <circle cx="144" cy="144" r={r}
              stroke="#f472b6" strokeWidth="15" fill="none"
              strokeDasharray={c}
              strokeDashoffset={offset}
              strokeLinecap="round"
              transform="rotate(-90 144 144)"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">

            <div className="text-5xl font-bold">
              {mm}:{ss}
            </div>

            <div>
              {mode === "work" ? "Working..." : "Break"}
            </div>

            <div className="text-sm text-gray-500">
              Set {setNow}/{setTotal}
            </div>

          </div>

        </div>

        <div className="flex gap-3 mt-4">

          <button
            onClick={toggle}
            className="bg-pink-400 text-white px-6 py-2 rounded-full"
          >
            {running ? "Stop" : "Start"}
          </button>

          <button
            onClick={reset}
            className="bg-gray-300 px-6 py-2 rounded-full"
          >
            Reset
          </button>

        </div>

      </div>

      {/* 📋 TASK */}
      <div className="bg-white p-4 rounded-xl shadow w-64">

        <h2 className="text-xl mb-3">Task</h2>

        {active.length === 0 && <p>No task</p>}

        {active.map(t => (
          <div
            key={t.id}
            onClick={() => setSelectedTask(t.id)}
            className={`p-2 mb-2 rounded cursor-pointer
              ${selectedTask === t.id
                ? "bg-pink-200"
                : "bg-pink-50"}`}
          >
            {t.text}
          </div>
        ))}

      </div>

    </div>
  );
}