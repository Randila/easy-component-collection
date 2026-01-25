import {client} from "./client";
import { sanityFetch } from "./live";
import { Demo_Course_Query, get_single_course, Programs_Qurery } from "./queries";

export async function getCourses(){
    const data = await sanityFetch({query:Programs_Qurery});
    return data.data;
    // return await client.fetch(Programs_Qurery);
}

export async function getDemoCourse(){
    return await client.fetch(Demo_Course_Query);
}

export async function getLiveData(){
    const data = await sanityFetch({query : Programs_Qurery});
    return data.data;
}

export async function getSingleCourse(slug:string) {
    const data = await sanityFetch({query:get_single_course(slug)})
    return data.data;    
    // return await client.fetch(get_single_course("beyond-basics-with-python"))
}