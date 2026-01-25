import { getCourses } from "./cms/lib/sanity/courses";
import TestCard from "./Components/testCourseCard";

export default async function Home({ searchParams }: any) {
  const realProducts = await getCourses();
  const { canceled } = await searchParams;
  const price = 49.99;
  const img = getRandomImage();

  if (canceled) {
    console.log(
      "Order canceled -- continue to shop around and checkout when youre ready",
    );
  }
  return (
    <div className="flex flex-col justify-center items-center h-fit py-10">
      <div className="flex flex-row w-screen h-fit flex-wrap gap-x-2 gap-y-1 px-10">
        {realProducts.map((p : any, idx : number) => (
          <TestCard data={p} key={idx}/>
        ))} 
      </div>
    </div>
  );
}

export async function getRandomImage() {
  const img = await fetch("https://picsum.photos/1920/1080");
  return img;
}
