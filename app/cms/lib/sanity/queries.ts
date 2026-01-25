import { defineQuery } from "next-sanity";

export const Programs_Qurery = defineQuery(`*[_type == "program"]|order(_createdAt asc){
  title,
  Subheading,
  "slug" : slug.current,
  Discounted_Price,
  Actual_Price,
  }`);

export const get_single_course =(slug:string)=>{
  const query = defineQuery(`*[_type == "program" && slug.current == '${slug}']|order(_createdAt asc)[0]{
  title,
  Subheading,
  "slug" : slug.current,
  Discounted_Price,
  Actual_Price,
  }`)
  return query;
}

export const Demo_Course_Query = defineQuery(`*[_type == "program"]{
  title,
    subheading,
    "bg_img" : Background_Image.asset._ref,
    "Bg-img-url" : Background_Image.asset->url,
    "slug": slug.current,
    Lesson_Content,
    Course_Content[]{
      "Section Title" : Section_Title,
       Lesson_Data[]{
         Lesson_Name,
         Lesson_Duration
       }
    },
    Course_Requirements,
    Course_Description,
    "Price" : Actual_Price ,
    Discount,
    "Final Price" : select(Discount > 0 => Actual_Price - (Actual_Price*(Discount/100)) , Actual_Price),
    "Card Image" : Course_Image.asset._ref,
    "Card-Image-URL" : Course_Image.asset->url,
    Course_Features,
}`);