import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/actions";

function AddTask() {
  const [value, setValue] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    dispatch(addTask(trimmed));
    setValue("");
  };

  return (
    <div className="flex gap-2 mb-4">
      <input className="flex-1 px-4 py-2 rounded-xl bg-white/10 border border-purple-400/30 text-white placeholder-purple-300/50 outline-none focus:border-purple-400 transition" placeholder="Nouvelle tâche…" value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleAdd()}/>
      <button className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold transition" onClick={handleAdd}>
        ＋ Ajouter
      </button>
    </div>
  );
}

export default AddTask;