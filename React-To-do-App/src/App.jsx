//Ab hame isme react hook form use karna hai 

// import { nanoid } from "nanoid";
import Create from "./components/create";
import Read from "./components/read";

const App = () => {
 
  
  // const [city, setcity] = useState("mumbai")

 
  

  return (
    <div className="text-white flex w-screen h-screen bg-gray-800">
      <Create />
      <Read />
    </div>
  );
};

export default App;
