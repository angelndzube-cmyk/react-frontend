import { useReducer, useState } from 'react';
import { TodosContext } from './TodosContext';
import TodoList from './ToDoList';
import TodoForm from './ToDoForm';
import 'bootstrap/dist/css/bootstrap.min.css';

const todosInitialState = {
  todos: [
    { id: 1, text: 'Finishing writing hooks chapter' },
    { id: 2, text: 'Play with kids' },
    { id: 3, text: 'Read bible' },
  ]
};

function todosReducer(state, action) {
  switch (action.type) {
    case 'add':
      return { ...state, todos: [...state.todos, action.payload] };
    case 'delete':
      return { ...state, todos: state.todos.filter(todo => todo.id !== action.payload) };
    case 'edit': {
      const updatedTodo = action.payload;
      const index = state.todos.findIndex(t => t.id === updatedTodo.id);
      const updatedTodos = [
        ...state.todos.slice(0, index),
        updatedTodo,
        ...state.todos.slice(index + 1)
      ];
      return { ...state, todos: updatedTodos };
    }
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(todosReducer, todosInitialState);
  const [editTodo, setEditTodo] = useState(null);

  return (
    <TodosContext.Provider value={{ state, dispatch, editTodo, setEditTodo }}>
      <div style={{ padding: '20px' }}>
        <h1>ToDo App - Chapter 8</h1>
        <TodoForm />
        <TodoList />
      </div>
    </TodosContext.Provider>
  );
}

export default App;