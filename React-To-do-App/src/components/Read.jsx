import { toast } from "react-toastify";
import { todoContext } from "./Wrapper";
import { useContext } from "react";

//Ab hame isme react hook form use karna hai
const Read = () => {
  const [todos, settodos] = useContext(todoContext);
  // console.log(s)

  // const todos = props.todos;
  // const settodos = props.settodos;
  const DeleteHandler = (id) => {
    // console.log("Delete pressed");
    const filtedtodo = todos.filter((todo) => todo.id != id);
    settodos(filtedtodo);
    toast.error("Todo Deleted ");
  };

  const rendertodos = todos.map((todo) => {
    return (
      <li
        key={todo.id}
        className="flex justify-between items-center m-4 p-4 bg-gray-400 rounded border-2 border-pink-400"
      >
        <span className=" text-xl font-thin ">{todo.title} </span>|
        <button
          className="bg-transparent hover:bg blue-500  font-semibold hover:text-white py-1 px-2 border border-blue-500 hover:border-pink-400 rounded"
          onClick={() => DeleteHandler(todo.id)}
        >
          Delete
        </button>{" "}
      </li>
    );
  });
  return (
    <div className=" w-[40%] p-10">
      <h1 className="mb-10 text-5xl font-thin">
        <span className="text-pink-400">Pending</span>
        Todos
      </h1>
      <ol>{rendertodos}</ol>
    </div>
  );
};

export default Read;
