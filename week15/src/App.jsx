import { useState, useEffect } from "react";
import TaskItem from './components/TaskItem';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks])

  const [filter, setFilter] = useState("all")
  const FilteredTasks = tasks.filter((task) => {
    if(filter === "done") {
      return task.done
    }
    if(filter === "undone") {
      return !task.done
    }
    return true;
  })

  const addTask = (event) => {
    event.preventDefault();
    const text = input.trim();
    if(text === "") return;
    setTasks([...tasks, {id: Date.now(), text, done: false}]);
    setInput("");
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) => 
        task.id === id ? {...task, done: !task.done} : task
      )
    )
  }

  const deleteTask = (id) => {
    if(window.confirm('このタスクを削除しますか？')) {
      setTasks(
        tasks.filter((task) => 
          task.id !== id
        )
      )
    }
  }

  return (
    <main className="bg-taupe-200">
      <div className="max-w-3xl min-h-screen mx-auto px-8 py-8">
        <h1 className="mb-6 text-taupe-700 text-xl text-center font-bold">タスク管理</h1>
        <form onSubmit={addTask} className="flex gap-2 md:gap-4 mt-4">
          <input
            type="text"
            value={input}
            className="flex-1 px-4 md:px-6 py-2 md:py-3 border border-taupe-500 rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-taupe-400"
            onChange={(event) => setInput(event.target.value)}
            placeholder="新しいタスクを入力…"
          />
          <button
            type="submit"
            className="shrink-0 px-4 md:px-6 py-2 bg-taupe-600 rounded-full text-white font-bold cursor-pointer hover:bg-taupe-700 transition"
          >
            追加
          </button>
        </form>

        <div className="flex items-center w-fit mt-5 rounded-full bg-white">
          <button
            className={`px-4 py-2 rounded-full text-sm cursor-pointer ${filter === "all" ? `bg-taupe-500 text-white` : `text-taupe-700 hover:bg-taupe-300 transition` }`}
            onClick={() => setFilter("all")}
          >
            すべて
          </button>
          <button
            className={`px-4 py-2 rounded-full text-sm cursor-pointer ${filter === "undone" ? `bg-taupe-500 text-white` : `text-taupe-700 hover:bg-taupe-300 transition` }`}
            onClick={() => setFilter("undone")}
          >
            未完了
          </button>
          <button
            className={`px-4 py-2 rounded-full text-sm cursor-pointer ${filter === "done" ? `bg-taupe-500 text-white` : `text-taupe-700 hover:bg-taupe-300 transition` }`}
            onClick={() => setFilter("done")}
          >
            完了済み
          </button>
        </div>

        <ul className={`mt-6 px-4 py-px bg-white rounded-lg border border-taupe-500 ${FilteredTasks.length === 0 ? `hidden` : ``}`}>
          {FilteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              tasks={FilteredTasks}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))}
        </ul>
        {FilteredTasks.length === 0 && (
          <p className="mt-6 ml-3 text-taupe-500">タスクがありません。</p>
        )}
      </div>
    </main>
  );
}
export default App;