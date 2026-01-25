import { getCourses, getSingleCourse } from "@/app/cms/lib/sanity/courses";

export async function GET(){
    // const courses = await getSingleCourse("beyond-basics-with-python");
    const courses = await getSingleCourse("beyond-basics-with-python");
    return Response.json(courses);
    // return Response.json(courses);
}
