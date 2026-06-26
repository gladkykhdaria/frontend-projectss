import { useState, useEffect } from "react";

const PRIORITIES = { high: { label: "High", color: "#ef4444" }, medium: { label: "Medium", color: "#f59e0b" }, low: { label: "Low", color: "#22c55e" } };
const FILTERS = ["All", "Active", "Completed"];

function load() { try { return JSON.parse(localStorage.getItem("todos")) || []; } catch { return []; } }

export default function App() {
  const [todos, setTodos] = useState(load);
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("medium");
  const [filter, setFilter] = useState("All");

  useEffect(() => localStorage.setItem("todos", JSON.stringify(todos)), [todos]);

  function add() {
    if (!text.trim()) return;
    setTodos(t => [{ id: crypto.randomUUID(), text: text.trim(), priority, done: false, createdAt: new Date().toISOString() }, ...t]);
    setText("");
  }

  function toggle(id) { setTodos(t => t.map(x => x.id === id ? { ...x, done: !x.done } : x)); }
  function remove(id) { setTodos(t => t.filter(x => x.id !== id)); }
  function clearDone() { setTodos(t => t.filter(x => !x.done)); }

  const visible = todos.filter(t => filter === "All" ? true : filter === "Active" ? !t.done : t.done);
  const doneCount = todos.filter(t => t.done).length;

  const S = {
    wrap: { minHeight: "100vh", background: "#f8f7f4", fontFamily: "'Inter',sans-serif", padding: "40px 16px" },
    inner: { maxWidth: "520px", margin: "0 auto" },
    title: { fontWeight: 800, fontSize: "1.8rem", marginBottom: "6px", color: "#0d1b2a" },
    sub: { color: "#999", fontSize: "0.88rem", marginBottom: "28px" },
    inputRow: { display: "flex", gap: "8px", marginBottom: "12px" },
    input: { flex: 1, padding: "12px 16px", borderRadius: "12px", border: "1.5px solid #ede9f8", fontSize: "0.95rem", fontFamily: "'Inter',sans-serif", outline: "none", background: "#fff" },
    addBtn: { padding: "12px 22px", borderRadius: "12px", border: "none", background: "#0d1b2a", color: "#fff", fontWeight: 700, fontSize: "0.9rem" },
    priorityRow: { display: "flex", gap: "8px", marginBottom: "20px" },
    pChip: (p) => ({ padding: "6px 14px", borderRadius: "20px", border: `2px solid ${PRIORITIES[p].color}`, background: priority === p ? PRIORITIES[p].color : "transparent", color: priority === p ? "#fff" : PRIORITIES[p].color, fontWeight: 600, fontSize: "0.78rem", cursor: "pointer" }),
    filterRow: { display: "flex", gap: "8px", marginBottom: "16px" },
    fChip: (f) => ({ padding: "6px 16px", borderRadius: "20px", border: "2px solid #ede9f8", background: filter === f ? "#0d1b2a" : "transparent", color: filter === f ? "#fff" : "#888", fontWeight: 600, fontSize: "0.8rem", cursor: "pointer" }),
    todoItem: { display: "flex", alignItems: "center", gap: "12px", background: "#fff", borderRadius: "12px", padding: "14px 16px", marginBottom: "8px", border: "1px solid #ede9f8" },
    checkbox: { width: "20px", height: "20px", borderRadius: "6px", border: "2px solid #c9b8ff", cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" },
    todoText: (done) => ({ flex: 1, fontSize: "0.92rem", color: done ? "#bbb" : "#0d1b2a", textDecoration: done ? "line-through" : "none" }),
    dot: (p) => ({ width: "8px", height: "8px", borderRadius: "50%", background: PRIORITIES[p].color, flexShrink: 0 }),
    delBtn: { background: "none", border: "none", color: "#ddd", fontSize: "1rem", cursor: "pointer", padding: "0 4px" },
    footer: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px", fontSize: "0.8rem", color: "#999" },
    clearBtn: { background: "none", border: "none", color: "#c9b8ff", fontWeight: 600, fontSize: "0.8rem", cursor: "pointer" },
  };

  return (
    <div style={S.wrap}>
      <div style={S.inner}>
        <div style={S.title}>My Tasks</div>
        <div style={S.sub}>{todos.length - doneCount} remaining - {doneCount} completed</div>

        <div style={S.inputRow}>
          <input style={S.input} placeholder="Add a new task..." value={text}
            onChange={e => setText(e.target.value)} onKeyDown={e => e.key === "Enter" && add()} />
          <button style={S.addBtn} onClick={add}>Add</button>
        </div>

        <div style={S.priorityRow}>
          {Object.keys(PRIORITIES).map(p => (
            <button key={p} style={S.pChip(p)} onClick={() => setPriority(p)}>{PRIORITIES[p].label}</button>
          ))}
        </div>

        <div style={S.filterRow}>
          {FILTERS.map(f => <button key={f} style={S.fChip(f)} onClick={() => setFilter(f)}>{f}</button>)}
        </div>

        {visible.length === 0 && (
          <div style={{ textAlign: "center", padding: "40px", color: "#ccc" }}>no tasks here</div>
        )}

        {visible.map(todo => (
          <div key={todo.id} style={S.todoItem}>
            <div style={{ ...S.checkbox, background: todo.done ? "#c9b8ff" : "transparent" }} onClick={() => toggle(todo.id)}>
              {todo.done && <span style={{ color: "#fff", fontSize: "0.75rem", fontWeight: 700 }}>✓</span>}
            </div>
            <div style={S.dot(todo.priority)} />
            <div style={S.todoText(todo.done)}>{todo.text}</div>
            <button style={S.delBtn} onClick={() => remove(todo.id)}>×</button>
          </div>
        ))}

        <div style={S.footer}>
          <span>{todos.length} total tasks</span>
          {doneCount > 0 && <button style={S.clearBtn} onClick={clearDone}>Clear completed</button>}
        </div>
      </div>
    </div>
  );
}
