// import HomePage from "./Components/Ui/homePage";
// import { defineQuery } from "next-sanity";
// import { sanityFetch } from "../lib/sanity/live";
// const Programs_Qurery = defineQuery(`*[title != null]{title , description}`);
// import { getCourses } from "@/lib/sanity/courses";

export default function Home() {
  // const data = await getCourses();
  // const data = await fetch("/api/hello");
  // console.log(data)
  // const callApi = async()=>{
  //   const result = await fetch("/api/sanity")
  //   console.log("result is : ", result);
  //   // const data = await result.json()
  //   // console.log("data is : ", data);
  // 
  return (
    <>
      <br />
      hey!
      <br />
      <button className="border rounded-2xl p-5"> Call API</button>
      {/* <div className="flex flex-col gap-3">
        {data.map((course : any , idx :any) => (
          <div className="" key={idx}>
          <span>{course.title}</span> <span>{`+ ${course.description}`}</span>
          </div>
        ))}
      </div> */}
    </>
  );
}
