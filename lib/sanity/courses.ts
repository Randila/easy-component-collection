import {client} from "./client";
import { Programs_Qurery } from "./queries";

export async function getCourses(){
    return await client.fetch(Programs_Qurery);
}