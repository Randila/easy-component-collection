import { productData } from "@/data/products";

export async function GET(id:  number) {
    return Response.json(productData);
}