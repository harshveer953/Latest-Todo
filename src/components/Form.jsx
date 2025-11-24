import React, { useEffect ,useState } from 'react'


const Form = ({addTodo , edit , updateTodo}) => {

  const [text , setText] = useState("")

        

        const handleSubmit = (e) =>{
            e.preventDefault()

            if(edit.isEdit){
                updateTodo({id : edit.todo.id , text})
            }else{
                  addTodo({
                id : crypto.randomUUID(),
                text : text

            })
            }

            setText("")
        }



           useEffect(() =>{
            setText(edit.todo.text)
        },[edit])



    return(

      <>
              {/* Input */}
        <form onSubmit={(e)=>handleSubmit(e)} className="flex items-center bg-white rounded-2xl shadow p-2 mb-6 border border-gray-200">
          <input value={text} onChange={(e)=> setText(e.target.value)}
            type="text"
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-2 bg-transparent focus:outline-none text-gray-700"
          />
          <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-xl font-medium active:scale-95 cursor-pointer">
            Add
          </button>
        </form>
      </>
    )
}

export default Form ;