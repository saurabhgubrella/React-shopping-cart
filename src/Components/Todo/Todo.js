import React from 'react';
import { nanoid } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, deleteTodo, updateTodo } from './redux/TodoSlice';
import TodoTable from './TodoTable';

const Todo = () => {
    const dispatch = useDispatch();
    const todos = useSelector((state) => state.todo.todos);
    const [todo, setTodo] = React.useState({
        name:"",
        phoneNo:"",
        email:"",
        address:"",
        password:"",
        DOB:"",

    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (todo.id) {
            dispatch(updateTodo(todo));
        } else {
            dispatch(addTodo({ ...todo, id: nanoid() }));
        }
        setTodo({
            name: "",
            phoneNo: "",
            email: "",
            address: "",
            password: "",
            DOB: "",
        });
    };

    const handleChange = (e) => {
        const {name, value} = e.target;
        setTodo((prevTodo) => ({
            ...prevTodo,
            [name]: value,
        }));
    }

    const handleDelete = (id) => {
        dispatch(deleteTodo(id));
    }

    const handleEdit = (id) => {
        const existingTodo = todos.find((todo) => todo.id === id);
        if (existingTodo) {
            setTodo(existingTodo);
        }
    };

    console.log(todo);
  return (
    <div>
        <h1>Create a Todo</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Enter a name" value={todo.name} onChange={handleChange} />
            <input type="text" name="phoneNo" placeholder="Enter a phone number" value={todo.phoneNo} onChange={handleChange} />
            <input type="email" name="email" placeholder="Enter an email" value={todo.email} onChange={handleChange} />
            <input type="text" name="address" placeholder="Enter an address" value={todo.address} onChange={handleChange} />
            <input type="password" name="password" placeholder="Enter a password" value={todo.password} onChange={handleChange} />
            <input type="date" name="DOB" placeholder="Enter a date of birth" value={todo.DOB} onChange={handleChange} />
            <button type="submit">{todo.id ? 'Update' : 'Submit'}</button>
        </form>
        <TodoTable
            todos={todos}
            onEdit={handleEdit}
            onDelete={handleDelete}
        />
    </div>
  )
}

export default Todo