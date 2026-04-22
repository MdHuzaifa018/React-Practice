//Ab hame isme react hook form use karna hai

import { nanoid } from "nanoid";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { todoContext } from "./Wrapper";
const Create = () => {
  const [todos, settodos] = useContext(todoContext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // const [title, settitle] = useState("");
  const submitHandler = (data) => {
    // yah par event nahi milta hai data name ka object milta hai
    console.log(data);
    data.isCompleted = false;
    data.id = nanoid();
    console.log(data);
    let copytodos = [...todos]; //spread operator
    copytodos.push(data);
    settodos(copytodos);

    toast.success("Todo created");
    reset();
    // e.preventDefault(); //page refresh nahi hoga
    // const newtodo = {
    //   id: nanoid(),
    //   // title: title,
    //   isCompleted: false,
    // };

    // let copytodos = [...todos]; //spread operator
    // copytodos.push(newtodo);
    // settodos(copytodos);
    // settitle("");

    // settodos([...todos, newtodo]) // we an also write from that way
  };

  // const buttoncss = {
  //   color: "white",
  //   padding: "5px 10px",
  //   backgroundColor: "transparent",
  //   border: "1px solid white",
  //   borderRadius: "5px",
  //   hover: "blue",
  // };

  return (
    <div className=" w-[80%] p-10 ">
      <h1 className="mb-10 text-5xl font-thin ">
        Set <span className="text-orange-400">Remainder</span> For <br />
        {""} Task
      </h1>

      <form onSubmit={handleSubmit(submitHandler)}>
        <input
          {...register("title", { required: "title can not be empty" })}
          className="p-2 w-full text-2xl font-thin border-b rounded"
          // onChange={(e) => settitle(e.target.value)}
          // value={title} // ye two war banding ki line hai ise remove kar raha hu
          type="text"
          placeholder="Enter task"
        />
        {/* {errors && errors.title && errors.title.message && <small> {errors.title.message} </small>} */}
        {/* // Isko likhne ka 2nd tarika  */}
        <small className="font-thin text-red-400">
          {errors?.title?.message}
        </small>

        {/* <input
          checked={Completed} 
          onChange={(e) => setCompleted(e.target.checked)}
          type="checkbox"
        /> */}
        <br />
        <br />

        {/* <select value={city} onChange={(e) => setcity(e.target.value)}>
          <option value="delhi">Delhi</option>
          <option value="mumbai">Mumbai</option>
          <option value="kolkata">Kolkata</option>
        </select> */}
        {/* <br />
        <br />
        <br /> */}
        <button className="mt-5 bg-transparent hover:bg blue-500 text-xl font-semibold hover:text-white py-2 px-10 border border-blue-500 hover:border-amber-500 rounded ">
          Create Task
        </button>
      </form>
    </div>
  );
};

export default Create;

/// Object destructring:
// const obj = {
// name: "huzaif"
// };

// const {name}= obj;
