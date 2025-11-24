📋 Todo App

A simple and responsive Todo App built using React with clean state management. Users can add, edit, delete, and mark tasks as complete.

🚀 Features

Add, edit, delete todos

Mark tasks as completed

Simple state management using React Hooks

Responsive UI

🧰 Tech Stack

React

JavaScript

CSS


📁 Project Structure
src/
 ├── components/
 ├── App.jsx
 ├── index.js

⚙️ Installation
git clone <repo-url>
cd todo-app
npm install
npm run dev

🧑‍💻 Usage

Add a task using the input field

Edit or delete tasks

Toggle task completion

🔄 State Management
const [todos, setTodos] = useState([]);


Add: setTodos([...todos, newTodo])

Update: setTodos(todos.map(...))

Delete: setTodos(todos.filter(...))

🛠️ Future Enhancements

LocalStorage support

Dark mode

Filters & search

📄 License

MIT License