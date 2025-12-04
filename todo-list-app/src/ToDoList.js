function ToDoList({ tasks }) {
  return (
    <div className="todo-list">
      <ul>
        {tasks.map((task, index) => (
          <li key={index} className="task-item">
            {task}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ToDoList;
