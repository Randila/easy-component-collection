export async function GET(){
    console.log("api called at : ", new Date() );
    return Response.json({
        message:"Hello World 👋",
        time : new Date().toLocaleTimeString()
    })
}