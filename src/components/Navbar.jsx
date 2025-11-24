import React from 'react'
 
 
 const Navbar = ({changeTheme}) =>{


    return(
       
        <>
              
      
           <nav className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-wide">
             Todo-App
          </h1>

         
          <button onClick={()=>changeTheme()} className="cursor-pointer px-4 py-2 bg-gray-700 hover:bg-gray-800 text-white rounded-xl shadow active:scale-95">
            Theme
          </button>

        </nav>
                   <h1 className="text-3xl font-extrabold text-gray-800 text-center mb-6 tracking-wide">
          My Tasks
        </h1>



   

        </>
        
    )
 }

 export default Navbar;

    