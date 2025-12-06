import React, { useRef } from 'react'

const ListTodo = (props) => {
const container = useRef(null)
let checkbox=useRef(null)
const delteinglist=(e)=>{
    console.log(e.target.id)
if(checkbox.current.checked){
    container.current.remove();
}
else{
  alert("please first select the chekcbox")
}
}


  
  return (
    <div ref={container} className='bg-sky-300 flex items-center justify-between p-2 text-2xl mt-3'>
        <input ref={checkbox} type="checkbox"  className=' w-5 h-5 rounded-[50%] border cursor-pointer' />
        <h3>{props.listname}</h3>
        <button   className='cursor-pointer'><i onClick={delteinglist} id={props.listindex} className="ri-delete-bin-7-fill"></i></button>
    </div>
  )
}

export default ListTodo