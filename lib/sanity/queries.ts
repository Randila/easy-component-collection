import { defineQuery } from "next-sanity";

export const Programs_Qurery = defineQuery(`*[title != null]{title , description}`);

export const Demo_Course_Query = defineQuery(`*[title == "Beyond Basics with Python"]{
  title,
    subheading,
    "Bg-img" : Background_Image.asset._ref,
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