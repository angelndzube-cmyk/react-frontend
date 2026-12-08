import { useContext } from 'react';
import { TodosContext } from './TodosContext';
import { Table, Button } from 'react-bootstrap';

function TodoList() {
    const { state, dispatch, setEditTodo } = useContext(TodosContext);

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
                            <Button variant="danger" onClick={() => dispatch({ type: 'delete', payload: todo.id })}>Delete</Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
    );
}

export default TodoList;