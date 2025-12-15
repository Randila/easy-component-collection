// import HomePage from "./Components/Ui/homePage";
'use client';

import { useState } from "react";


export default function Home() {
  const [msg,  setMsg] = useState("");
  const callApi = async()=>{
    const result = await fetch("/api/hello")
    console.log("result is : ", result);
    const data = await result.json()
    console.log("data is : ", data);
    setMsg(`${data.message}`);
  }

  const test=()=>{
    console.log("Testing the button");
  }
  return (
    <>Landing Page!
    <br />
    <button onClick={callApi} className="border p-5 rounded-2xl hover:bg-white hover:text-black"> Call Api</button>
    <br />
    <button onClick={test} className="border p-5 rounded-2xl hover:bg-white hover:text-black"> Test btn</button>
    <br />
    <p>{msg}</p>
    </>
  );
}



