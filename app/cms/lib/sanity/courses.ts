import {client} from "./client";
import { sanityFetch } from "./live";
import { Demo_Course_Query, Programs_Qurery } from "./queries";

export async function getCourses(){
    return await client.fetch(Programs_Qurery);
}

export async function getDemoCourse(){
    return await client.fetch(Demo_Course_Query);
}

export async function getLiveData(){
    const data = await sanityFetch({query : Programs_Qurery});
    return data.data;
}