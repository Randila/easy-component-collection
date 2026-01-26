import resend from "@/app/lib/resend";
import { NextResponse } from "next/server";

export async function POST(req:Request) {
    const body = await req.json();
    try{
        const {data, error} = await resend.emails.send({
            from : 'Acme <onboarding@resend.dev>',
            to: ['workingrandila@gmail.com'],
            subject: body.subject,
            html: '<p>Hello World </p>'
        })
        if(error){
            return Response.json({error},{status:500})
        }
        return Response.json({data})
    }catch(error){
        return NextResponse.json({error: "error"})
    }
}