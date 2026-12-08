import { useState, useContext, useEffect } from 'react';
import { TodosContext } from './TodosContext';
import { Form, Button } from 'react-bootstrap';
import { v4 as uuidv4 } from 'uuid';

function TodoForm() {
    const { dispatch, editTodo, setEditTodo } = useContext(TodosContext);
    const [todoText, setTodoText] = useState('');

    useEffect(() => {
        if (editTodo) setTodoText(editTodo.text);
        else setTodoText('');
    }, [editTodo]);

    const handleSubmit = (event) => {
        event.preventDefault();
        if (todoText.trim() === '') return;

        if (editTodo) {
            dispatch({ type: 'edit', payload: { id: editTodo.id, text: todoText } });
            setEditTodo(null);
        } else {
            dispatch({ type: 'add', payload: { id: uuidv4(), text: todoText } });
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