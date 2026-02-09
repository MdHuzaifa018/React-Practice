// import { useState } from "react";

import { useState } from "react";

// const App = () => {

//   const [todos, settodos]= useState([
//     { id: 1, title: "Kamm karle bhai", isCompleted: false },
//   ]);
//   return (
//     <div>
//       <h2>Create Task</h2>
//       <form action="">
//         <input onChange={(e)=>{

//         }} type="text" placeholder="title" />
//         <br />
//         <input type="checkbox" /> Completed
//         <br /><br />
//         <button>Create Todo</button>
//       </form>
//     </div>
//   )
// }

// export default App

const App = () => {
  const [todos, settodos] = useState([
    { id: 1, title: "Kamm Kar liya bhai", isCompleted: false },
  ]);

  const [title, settitle] = useState("");
  const [Completed, setCompleted] = useState(false);

  // const [gender, setgender] = useState("female");
const [city, setcity] = useState("mumbai")
  return (
    <div>
      <h1>Create Task</h1>
      <form>
        <input
          onChange={(e) => 
            settitle(e.target.value)
          }
          value={title}
          type="text"
          placeholder="Enter task"
        />
        <input
        checked = {Completed}
          onChange={(e) => 
            setCompleted(e.target.checked)
          }
          type="checkbox"
        />
        <br /> <br />
        {/* <input
        value="male"
          onChange={(e) => 
            setgender (e.target.value)
          }
          checked ={gender == "male" && true}
          type="radio"
        />
        Male
        <input
        value="female"
          onChange={(e) => 
            setgender(e.target.value) 
          }
          checked ={gender== "female" && true}
          type="radio"
        /> */}
        {/* Female */}
        <br />
        <br />
        <select value={city} onChange={(e)=> setcity(e.target.value)}>
          <option value="delhi">Delhi</option>
          <option value="mumbai">Mumbai</option>
          <option value="kolkata">Kolkata</option>
        </select>
        <br />
        <br />
        <br />
        <button>Create Task</button>
      </form>
    </div>
  );
};

export default App;
