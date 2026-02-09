import { useState } from "react";


const Create = (props) => {
console.log(props)
  const [fullname, setfullname] = useState("");
  const [age, setage] = useState(18);

  const submitHandler = (e) => {
    e.preventDefault();
    const newuser = { fullname, age };
    console.log(newuser);// api -backend -database
  };
  return (
    <div>
      <h1>Register user</h1>
      <form onSubmit={submitHandler}>
        <input
          type="text"
          onChange={(e) => setfullname(e.target.value)}
          value={fullname}
          placeholder="full Name"
        />
        <input
          type="number"
          onChange={(e) => setage(e.target.value)}
          value={age}
          placeholder="age"
        />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default Create;
