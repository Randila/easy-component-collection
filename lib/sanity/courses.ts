import {client} from "./client";
import { Demo_Course_Query, Programs_Qurery } from "./queries";

export async function getCourses(){
    return await client.fetch(Programs_Qurery);
}

export async function getDemoCourse(){
    return await client.fetch(Demo_Course_Query);
}