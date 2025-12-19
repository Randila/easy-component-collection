import { getCourses, getDemoCourse } from "@/lib/sanity/courses";

export default async function Home() {
  const data = await getDemoCourse();
  // const goodData = data.json();
  {data.map((course :any )=>(
    console.log(course.title)
  ))}
  return (
    <>
      <br />
      hey!
      <br />
      <button className="border rounded-2xl p-5"> Call API</button>
      <div className="flex flex-col gap-3">
        {/* {data.map((course : any , idx :any) => (
          <div className="" key={idx}>
          <span>{course.title}</span> <span>{`+ ${course.description}`}</span>
          </div>
        ))} */}
        {/* <pre>{JSON.stringify(data, null , 2)}</pre> */}
        <p>{data.title}</p>
      </div>
    </>
  );
}
