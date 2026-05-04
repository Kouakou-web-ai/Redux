import { useSelector } from "react-redux";
import Task from "./Task";

function ListTask() {
  const { tasks, filter } = useSelector((state) => state);

  const filtered = tasks.filter((t) => {
    if (filter === "done") return t.isDone;
    if (filter === "undone") return !t.isDone;
    return true;
  });

  if (filtered.length === 0) {
    return <p className="text-center text-purple-400/50 italic py-8">Aucune tâche à afficher.</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      {filtered.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}

export default ListTask;