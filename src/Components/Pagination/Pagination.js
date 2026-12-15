import { useEffect, useState } from 'react';
import './Pagination.css';

const PAGE_SIZE = 10;
const PAGE_BUTTON_COUNT = 3;

function Pagination() {
    const [todos, setTodos] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/todos')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Request failed: ${response.status}`);
                }
                return response.json();
            })
            .then(setTodos)
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    const pageCount = Math.ceil(todos.length / PAGE_SIZE);
    const start = (page - 1) * PAGE_SIZE;
    const visibleTodos = todos.slice(start, start + PAGE_SIZE);
    const firstPage = Math.max(
        1,
        Math.min(page - 1, pageCount - PAGE_BUTTON_COUNT + 1)
    );
    const pageNumbers = Array.from(
        { length: Math.min(pageCount, PAGE_BUTTON_COUNT) },
        (_, index) => firstPage + index
    );

    let content;

    if (loading) {
        content = <p className="pagination-message" role="status">Loading todos...</p>;
    } else if (error) {
        content = (
            <p className="pagination-message pagination-error" role="alert">
                Could not load todos: {error}
            </p>
        );
    } else {
        content = (
            <>
                <ul className="todo-cards">
                    {visibleTodos.map(todo => (
                        <li className="todo-card" key={todo.id}>
                            <span className="todo-card-id">#{todo.id}</span>
                            <h2>{todo.title}</h2>
                            <span className={`todo-status ${todo.completed ? 'is-complete' : 'is-pending'}`}>
                                {todo.completed ? 'Completed' : 'Pending'}
                            </span>
                        </li>
                    ))}
                </ul>
            </>
        );
    }

    return (
        <main className="pagination-page">
            <section className="pagination-panel" aria-labelledby="pagination-heading">
                <header className="pagination-header">
                    <div>
                        <p className="pagination-eyebrow">YOUR TASKS</p>
                        <h1 id="pagination-heading">Todo list</h1>
                        <p className="pagination-description">Browse your todos page by page.</p>
                    </div>
                    {!loading && !error && (
                        <span className="pagination-total">{todos.length} todos</span>
                    )}
                </header>
                {content}
                <nav className="pagination-controls" aria-label="Todo list pages">
                    <button
                        className="pagination-button pagination-step"
                        type="button"
                        disabled={page <= 1}
                        onClick={() => setPage(page - 1)}
                    >
                        Previous
                    </button>

                    <div className="pagination-pages">
                        {pageNumbers.map(pageNumber => (
                            <button
                                className={`pagination-button pagination-page-number ${page === pageNumber ? 'is-current' : ''}`}
                                type="button"
                                key={pageNumber}
                                aria-current={page === pageNumber ? 'page' : undefined}
                                onClick={() => setPage(pageNumber)}
                            >
                                {pageNumber}
                            </button>
                        ))}
                    </div>

                    <button
                        className="pagination-button pagination-step"
                        type="button"
                        disabled={page >= pageCount}
                        onClick={() => setPage(page + 1)}
                    >
                        Next
                    </button>
                </nav>
                {!loading && !error && (
                    <p className="pagination-summary" aria-live="polite">
                        Showing {start + 1}–{Math.min(start + PAGE_SIZE, todos.length)} of {todos.length}
                    </p>
                )}
            </section>
        </main>
    );
}

export default Pagination;
