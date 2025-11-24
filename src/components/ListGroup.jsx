import React from 'react'
import ListItem from './ListItem';

const ListGroup = ({ todos,removeTodo , editTodo}) =>{


           if (todos.length == 0) {
            return(
                <h1 className='my-4 text-center'>No Todo yet</h1>
            )
        }



    return(
        <>
          
        {/* Todo List */}

        <ul className="space-y-4 ">
           {
            todos.map((todo) =>{
                return <ListItem key={todos.id} todos ={todo} removeTodo={removeTodo} editTodo={editTodo}/>
            })
         }
        </ul>
        </>
    )
}

export default ListGroup ;