import React, { useRef, useState } from "react";
import ListTodo from "./list-todo";

function Todo() {
  const inputref = useRef(null);
  const [inputdata, setinputdata] = useState([]);
  const add = () => {
    if(inputref.current.value!==""){
    inputdata.push(inputref.current.value);
    }
    setinputdata([...inputdata]);
    inputref.current.value = "";
  };
  return (
    <div className="h-96 w-[400px] bg-green-600 p-10 flex flex-col  rounded-2xl">
      <div className="flex">
        <input
          ref={inputref}
          type="text"
          placeholder="Enter something"
          className="border border-2 border-cyan-200  rounded h-10 w-3/4 focus:outline-none p-2"
        />
        <button
          onClick={add}
          className="bg-orange-500 h-10 w-1/4 ml-2 rounded cursor-pointer active:scale-95 text-white"
        >Add </button>
      </div>
      {inputdata.map((elem,index)=>{
        return <div key={index}> <ListTodo listname={elem} listindex={index} /> </div>
      })}
    </div>
  );
}

export default Todo;
