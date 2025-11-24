import React from 'react'

const ListItem = ({todos, removeTodo , editTodo}) =>{

    return(
        <>
            <li className="flex items-center justify-between f-wrap p-3 rounded-2xl shadow bg-white border border-gray-200">
                <p className='text-sm font-sm text-gray-400 my-4'>{todos.id}</p>
            <span className="font-medium text-gray-700">{todos.text}</span>
            <div className="flex items-center gap-3">
              <button onClick={()=>editTodo(todos)} className="cursor-pointer text-yellow-500 font-bold">✎</button>
              <button onClick={() =>removeTodo(todos.id)} className="cursor-pointer text-red-500 font-bold">×</button>
            </div>
          </li>
        </>
    )
}

export default ListItem;