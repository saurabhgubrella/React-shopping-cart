import React from 'react';
import './redux/TodoTable.css';

const TodoTable = ({ todos, onEdit, onDelete }) => (
    <section className="todo-table-card" aria-labelledby="todo-table-heading">
        <div className="todo-table-heading">
            <div>
                <h2 id="todo-table-heading">Saved records</h2>
                <p>View and manage your submitted details.</p>
            </div>
            <span className="todo-table-count">{todos.length} total</span>
        </div>

        {todos.length === 0 ? (
            <div className="todo-table-empty">No records yet. Submit the form to add one.</div>
        ) : (
            <div className="todo-table-scroll">
                <table className="todo-table">
                    <thead>
                        <tr>
                            <th scope="col">Name</th>
                            <th scope="col">Phone number</th>
                            <th scope="col">Email</th>
                            <th scope="col">Address</th>
                            <th scope="col">Date of birth</th>
                            <th scope="col">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {todos.map(({ id, name, phoneNo, email, address, DOB }) => (
                            <tr key={id}>
                                <td className="todo-table-name">{name}</td>
                                <td>{phoneNo}</td>
                                <td>{email}</td>
                                <td>{address}</td>
                                <td>{DOB}</td>
                                <td>
                                    <div className="todo-table-actions">
                                        <button
                                            className="todo-table-button todo-table-button-edit"
                                            type="button"
                                            aria-label={`Edit ${name}`}
                                            onClick={() => onEdit(id)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="todo-table-button todo-table-button-delete"
                                            type="button"
                                            aria-label={`Delete ${name}`}
                                            onClick={() => onDelete(id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}
    </section>
);

export default TodoTable;
