import { getCourses, getSingleCourse } from "@/app/cms/lib/sanity/courses";
import { stripe } from "@/app/lib/stripe";
import { productData } from "@/data/products";

export async function POST(req: Request) {
  let body;
  try {
    body = await req.json();
    // body = productData;
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const { productSlug } = body;
  if (!productSlug) {
    return new Response("Missing productId", { status: 400 });
  }

  //   const product = productData.find(p => p.id);
  const data = await getSingleCourse(productSlug);
  if (!data) {
    return new Response("Couldn't get data from Sanity", { status: 400 });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    phone_number_collection: { enabled: false },
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: data.title,
            images: ["https://picsum.photos/1920/1080"],
            description: data.Subheading,
            // name: "Test Product",
          },
          unit_amount: data.Discounted_Price * 100,
          //   unit_amount: 49.99 * 100,
        },
        quantity: 1,
      },
    ],
    metadata: {
      courseTitle : data.title,
      coursePrice : data.Discounted_Price,
      email:"test",
      firstNameParent :"test",
      lastNameParent :"test",
      phoneNumber :"test",
      firstNameStudent :"test",
      lastNameStudent :"test",
      studentAge :"test",
      previousKnowledge :"test",
      studentLocation :"test",
    },
    success_url: "http://localhost:3000/success",
    cancel_url: "http://localhost:3000/failure",
  });

  if (!session) {
    return new Response("Couldn't create session", { status: 400 });
  }

  if (stripe) {
    return Response.json({ url: session.url });
  }
}
