import { nanoid } from "nanoid";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { recipecontext } from "../context/RecipeContext";

const Create = () => {
    const {data,setdata }= useContext(recipecontext)
    
   const { register, handleSubmit, reset } = useForm();
  const SubmitHandler = (recipe)=>{
    recipe.id=nanoid (); 
    // console.log(recipe);

    // const copydata= [...data];
    // copydata.push(recipe);
    // setdata(copydata);
    setdata([...data, recipe])
    

    reset();

  }
   return (
    <form onSubmit={handleSubmit(SubmitHandler)}>
      <input
        className="block border-b outline-0 p-2 "
        {...register("image")}
        type="url"
        placeholder="Enter image url"
      />
      <small className="text-red-400">This is how the error is shown </small>
      <input
        className="block border-b outline-0 p-2"
        {...register("title")}
        type="text"
        placeholder="Recipe title"
      />
      <small className="text-red-400">This is how the error is shown </small>

      <input className="block border-b outline-0 p-2" {...register("chef")} type="text" placeholder="chef Name"/>

      <textarea
        className="block border-b outline-0 p-2"
        {...register("description")}
        placeholder="//start from here"
      ></textarea>
      <small className="text-red-400">This is how the error is shown </small>
      <textarea
        className="block border-b outline-0 p-2"
        {...register("ingridrents")}
        placeholder="//write ingridrents seperated by comma "
      ></textarea>
      <small className="text-red-400">This is how the error is shown </small>

      <textarea
        className="block border-b outline-0 p-2"
        {...register("instructions")}
        placeholder="//write instructions seperated by comma "
      ></textarea>
      <select
        className="bg-black block border-b outline-0 p-2"
        {...register("catagory")}
        placeholder="//write instructions seperated by comma "
      >
        <option value="cat-1">Catagory 1</option>
        <option value="cat-2">Catagory 2</option>
        <option value="cat-3">Catagory 3</option>
      </select>

      <small className="text-red-400">This is how the error is shown </small>
      <button className="mt-5 block bg-gray-900 px-4 py-2 rounded border">
        
        Save Recipe
      </button>
    </form>
  );
};

export default Create;
