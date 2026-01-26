'use client';

const EmailPrototype = () => {
    const handleTestEmail = async()=>{
        const res = await fetch("https://formsubmit.co/0441cb3ccd2d480eb076e489a8e96c27" ,{
            method : "POST",
            body : "Testing text"
        })

        if(!res){
            console.log("Email fetch failed");
        }
        console.log("Email fetch result :" ,res.json());
                
    }
  return (
    <div className="flex flex-col justify-center items-center w-screen h-screen bg-white gap-3">
      <div className="w-2xl ">
        <h1 className="text-3xl font-bold text-center">Test Email</h1>
        <form action="https://formsubmit.co/0441cb3ccd2d480eb076e489a8e96c27" method="POST" className="flex flex-col gap-3 items-center">
        <input type="hidden" name="_next" value={"http://localhost:3000/success"} />
        <input type="hidden" name="_captcha" value={"false"} />
          <input
            type="text"
            name="name"
            id=""
            placeholder="username"
            className="border p-2 w-full"
          />
          <textarea
            name="message"
            id=""
            placeholder="Email Body"
            className="border w-full"
          ></textarea>
          <button type="submit" className="border w-fit p-3 font-bold hover:bg-black hover:text-white" > Send Email</button>
        </form>
        <button className="border w-fit p-3 font-bold hover:bg-black hover:text-white" onClick={()=> handleTestEmail}>Test Btn</button>
      </div>
    </div>
  );
};

export default EmailPrototype;
