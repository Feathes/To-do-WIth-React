import Todo from "./component/To-do";

function App() {
 
  return (
    <div className="bg-sky-700  h-screen flex flex-col justify-center items-center">
      <h1 className="text-white text-5xl mt-[-100px] mb-10  ">To Do list</h1>
      <Todo />
    </div>
  );
}

export default App;
