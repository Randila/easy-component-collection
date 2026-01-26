// import { stripe } from "@/app/lib/stripe";
// import { headers } from "next/headers";
// import { NextResponse } from "next/server";
// import Stripe from "stripe";

// export async function POST(req: Request) {
//     let body;
//     let headerList;
//     let signature;
//     try{
//         body = await req.text();
//         headerList = await headers();
//         signature = headerList.get("stripe-signature")
//         // if(!process.env.STRIPE_WEBHOOK_SECRET){
//         //     console.log("Invalid stripe webhook secret");
//         //     return new Response("Invalid Stripe Webhook Secret",{status:400});

//         // }

//         const event = stripe.webhooks.constructEvent(body, signature!, process.env.STRIPE_WEBHOOK_SECRET!);
//         // if(event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded'){
//             // console.log('Payment successfull : ',event);
//         // }

//         // return NextResponse.json({recieved : true} , {status : 200});

//         if(event.type === "checkout.session.completed"){
//             const session = event.data.object as Stripe.Checkout.Session;

//             console.log("Payment Successful");
//             console.log("Metadata:", session.metadata);
//             console.log("Customer email:", session.customer_details?.email);
//         }
//     }catch(err){
//         // console.error(`Webhook Error : ${err}`)
//         return NextResponse.json({error : err},{status:400});
//         // return new Response("invalid request body",{status:400});
//     }
// }

import resend from "@/app/lib/resend";
import { stripe } from "@/app/lib/stripe";
import Stripe from "stripe";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return new Response("Missing stripe signature", { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!,
    );
  } catch (err) {
    console.error("Webhook verification failed:", err);
    return new Response("Webhook error", { status: 400 });
  }

  // ✅ Handle event
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    // const formData = session.metadata?.registrationData ? JSON.parse(session.metadata.registrationData) : null;

    console.log("✅ Payment successful");
    // console.log("Form Data :",formData);
    console.log("Metadata:", session.metadata);
    console.log("Customer email:", session.customer_details?.email);
    console.log("Payment Currency : ", session.currency);
    try {
      const { data, error } = await resend.emails.send({
        from: "Acme <onboarding@resend.dev>",
        to: ["workingrandila@gmail.com"],
        subject: "body.subject",
        html: "<p>Hello World </p>",
      });
      if (error) {
        return Response.json({ error }, { status: 500 });
      }
      return Response.json({ data });
    } catch (error) {
      return Response.json({ error: "error" });
    }
  }

  // ✅ VERY IMPORTANT
  return new Response("OK", { status: 200 });
}
