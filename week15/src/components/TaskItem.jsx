function TaskItem ({tasks, task, onToggle, onDelete}) {
  return (
    <li className={`flex justify-between items-center gap-4 ${tasks.indexOf(task) === tasks.length - 1 ? `` : `border-b border-gray-400`}`}>
      <p
        className={`flex-1 ml-2 py-2 cursor-pointer ${task.done ? `line-through text-gray-400` : `hover:opacity-70 transition`}`}
        onClick={() => onToggle(task.id)}
      >
          {task.text}
      </p>
      <button
        className="my-3 px-4 md:px-6 py-2 border border-red-400 bg-red-50 rounded text-red-400 text-xs font-bold hover:bg-red-400 hover:text-white transition cursor-pointer"
        onClick={() => onDelete(task.id)}
      >
        削除
      </button>
    </li>
  );
}
export default TaskItem;