import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Form from "./components/Form";
import ListGroup from "./components/ListGroup";

const App = () =>{

 const [dark , setDark] = useState(true)

const changeTheme = () => {
    setDark(dark ? false : true)
}

 const [todos , setTodos] = useState([])

 const [edit , setEdit] = useState({
          todo : {},
          isEdit : false
        })

// Add Todo

 const addTodo = (todo) =>{
      setTodos([todo , ...todos])
 }

   // UpdateTask

  const updateTodo = (updatedTodo) =>{
       

        setTodos(todos.map((todo) =>todo.id === updatedTodo.id ? updatedTodo : todo))
  }


   // Edit task

  const editTodo = (oldTodo) =>{
     setEdit(
      {
          todo : oldTodo,
          isEdit : true
        }
     )
  }

    const removeTodo = (id) =>{
    
    
    setTodos(todos.filter(todo => todo.id !== id))

  }





  return(
    <>
      
         <div className={dark ? "min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center" : "min-h-screen bg-gradient-to-br from-gray-700 to-blue-100 flex items-center justify-center"}>
     
      <div className={dark ? "w-[90%] max-w-4xl bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-6 border border-white/40"  : "w-[90%] max-w-4xl bg-gray-400 backdrop-blur-xl shadow-2xl rounded-3xl p-6 border border-white/40"} > 
     <Navbar changeTheme={changeTheme}/>
       <Form addTodo={addTodo} edit={edit} updateTodo={updateTodo}/>
       <ListGroup todos={todos} removeTodo={removeTodo} editTodo={editTodo} dark={dark}/> 

          </div>
    </div>
         
    </>
  )
}


export default App;
