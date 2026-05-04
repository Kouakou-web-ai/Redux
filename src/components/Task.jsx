import { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask, deleteTask } from "../redux/actions";

function Task({ task }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.description);
  const dispatch = useDispatch();

  const saveEdit = () => {
    const trimmed = draft.trim();
    if (trimmed) dispatch(editTask(task.id, trimmed));
    setEditing(false);
  };

  return (
    <div className={`flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 transition ${task.isDone ? "opacity-60" : ""}`}>
      
      {/* Checkbox */}
      <button onClick={() => dispatch(toggleTask(task.id))} className={`w-6 h-6 rounded-full border-2 border-emerald-400 flex items-center justify-center text-emerald-900 font-bold text-sm shrink-0 transition ${task.isDone ? "bg-emerald-400" : "bg-transparent hover:bg-emerald-400/20"}`}>
        {task.isDone ? "✓" : ""}
      </button>

      {/* Description */}
      {editing ? (
        <input autoFocus className="flex-1 px-3 py-1 rounded-lg bg-white/10 border border-purple-400/40 text-white outline-none text-sm" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => {
            if (e.key === "Enter") saveEdit();
            if (e.key === "Escape") setEditing(false);
          }}/>
      ) : (
        <span className={`flex-1 text-purple-100 text-sm ${task.isDone ? "line-through text-purple-300/60" : ""}`}>
          {task.description}
        </span>
      )}

      {/* Actions */}
      <div className="flex gap-1">
        {editing ? (
          <>
            <button className="px-2 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/40 transition text-sm" onClick={saveEdit}>✔</button>
            <button className="px-2 py-1 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/40 transition text-sm" onClick={() => setEditing(false)}>✖</button>
          </>
        ) : (
          <button className="px-2 py-1 rounded-lg bg-purple-500/20 text-purple-400 hover:bg-purple-500/40 transition text-sm" onClick={() => { setDraft(task.description); setEditing(true); }}>✎</button>
        )}
        <button className="px-2 py-1 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/40 transition text-sm" onClick={() => dispatch(deleteTask(task.id))}>🗑</button>
      </div>
    </div>
  );
}

export default Task;