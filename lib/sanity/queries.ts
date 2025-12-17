import { defineQuery } from "next-sanity";

export const Programs_Qurery = defineQuery(`*[title != null]{title , description}`);