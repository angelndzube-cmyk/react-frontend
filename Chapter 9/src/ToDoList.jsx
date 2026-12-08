import { useContext } from 'react';
import { TodosContext } from './TodosContext';
import { Table, Button } from 'react-bootstrap';
import axios from 'axios';

function TodoList() {
  const { state, dispatch, setEditTodo } = useContext(TodosContext);
  const endpoint = 'http://localhost:3000/todos/';

  const handleDelete = async (todo) => {
    await axios.delete(endpoint + todo.id);
    dispatch({ type: 'delete', payload: todo.id });
  };

  return (
    <Table striped bordered hover>
      <thead>
        <tr><th>To Do</th><th>Edit</th><th>Delete</th></tr>
      </thead>
      <tbody>
        {state.todos.map(todo => (
          <tr key={todo.id}>
            <td>{todo.text}</td>
            <td>
              <Button variant="warning" onClick={() => setEditTodo(todo)}>Edit</Button>
            </td>
            <td>
              <Button variant="danger" onClick={() => handleDelete(todo)}>Delete</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default TodoList;