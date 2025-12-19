import { getDemoCourse } from "@/lib/sanity/courses";

export async function GET() {
    const demo_course = await getDemoCourse();
    return Response.json(demo_course);
}   