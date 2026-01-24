import { productData } from "@/data/products";
import Stripe from "stripe";

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req:Request) {
    let body;
    try{
        body  = await req.json();
        // body = productData;
    }catch{
        return new Response("Invalid JSON" , {status :400})
    }   

    const {productId} = body;
    if(!productId){
        return new Response("Missing productId",{status:400})
    }
  
  const product = productData.find(p => p.id === productId);

  if (!product) {
    return new Response("Invalid Products!",{status : 400});
  }
  return Response.json(product);
}
