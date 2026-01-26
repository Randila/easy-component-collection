// export async function POST(req:Request) {
//     try {
//         const body = await req.json()

//         const formData = new URLSearchParams({
//             name : "test",
//             email : "body.email",
//             message : "body.message"
//         });

//         const res = await fetch('https://formsubmit.co/workingrandila@gmail.com',{
//             method : 'POST',
//             headers:{
//                 'Content-Type' : 'application/x-www-form-urlencoded'
//             },
//             body: formData.toString()
//         })

//         if(res.ok){
//             return Response.json({success : true},{status :200})
//         }else{
//             return Response.json({error : "Failed to send email"},{status:500})
//         }
//     }catch(error : any){
//         return Response.json({error : error.message},{status:500})
//     }
    
// }

// app/api/sendMail/route.js (Next.js App Router)
export async function POST(request : Request) {
  const data = await request.json();

  const formData = new URLSearchParams();
  formData.append("name", "data.name");
  formData.append("email", "data.email");
  formData.append("message", "data.message");

  // optional FormSubmit fields
  formData.append("_subject", "New Contact Message");
  formData.append("_next", "http://localhost:3000/success");

  const res = await fetch(`https://formsubmit.co/workingrandila@gmail.com`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    return new Response(JSON.stringify({ error: "Failed to send" }), { status: 500 });
  }

  return Response.json({ success: true });
}
