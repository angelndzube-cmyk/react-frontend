import { useState, useContext, useEffect } from 'react';
import { TodosContext } from './TodosContext';
import { Form, Button } from 'react-bootstrap';
import axios from 'axios';

function TodoForm() {
  const { dispatch, editTodo, setEditTodo } = useContext(TodosContext);
  const [todoText, setTodoText] = useState('');
  const endpoint = 'http://localhost:3000/todos';

  useEffect(() => {
    if (editTodo) setTodoText(editTodo.text);
    else setTodoText('');
  }, [editTodo]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (todoText.trim() === '') return;

    if (editTodo) {
      const response = await axios.patch(endpoint + '/' + editTodo.id, { text: todoText });
      dispatch({ type: 'edit', payload: response.data });
      setEditTodo(null);
    } else {
      const response = await axios.post(endpoint, { text: todoText });
      dispatch({ type: 'add', payload: response.data });
    }
    setTodoText('');
  };

  return (
    <Form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <Form.Group>
        <Form.Control
          type="text"
          placeholder="Enter To Do"
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}
        />
      </Form.Group>
      <Button variant="primary" type="submit" style={{ marginTop: '10px' }}>
        {editTodo ? 'Edit' : 'Add'}
      </Button>
    </Form>
  );
}

export default TodoForm;