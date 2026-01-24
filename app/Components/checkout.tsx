'use client'
import { useStripe , useElements , PaymentElement } from "@stripe/react-stripe-js";
import { useEffect, useState } from "react";
const CheckoutPage = ({amount}:{amount:number}) => {
    const stripe = useStripe();
    const elements = useElements();
    const [error , setError] = useState<string>();
    const [clientSecret , setClientSecret] = useState("")
    const [loading, setLoading] = useState(false);

    useEffect(()=>{
        fetch("/api/create-payment-intent",{
            method:"POST",
            headers:{
                "Content-Type" : "application/json"
            },body:JSON.stringify({amount : 89 }),
        }).then((res)=> res.json())
        .then((data)=>setClientSecret(data.clientSecret));
    },[amount]);

    return(
        <form action="">
            <PaymentElement/>
            <button className="border border-white p-3 my-2 rounded-xl w-fit hover:bg-white hover:text-black">Pay</button>
        </form>
    )

}
 
export default CheckoutPage;