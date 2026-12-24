import { useState } from "react";

const login = () => {
  const [userName, setuserName] = useState(" ");
  const [password, setpassword] = useState(" ");

  const handleSubmit = (e) => {
    e.preventDefault();

    const loginDataPacket = {
      userName: userName,
      password: password,
    };
    console.log("login Successfull", loginDataPacket);
  };

  return (
    <>
      <div>
        <h1>Login Page</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="userName"
            placeholder="Enter your user name"
            onChange={(e) => setuserName(e.target.value)}
          />
          <input
            type="password"
            name="userName"
            placeholder="your password"
            onChange={(e) => setpassword(e.target.value)}
          />
          <button
            type="submit"
            className="border py-2 px-5 bg-blue-400 hover:bg-blue-600"
          >
            Login
          </button>
        </form>
      </div>
    </>
  );
};

export default login;
