import Link from "next/link";

Link
const PaymentSuccess = () => {
    return ( <>
        <div className="flex flex-col justify-center items-center h-screen gap-3">
            <h1 className="font-bold text-4xl">
                Payment is Successfull!
            </h1>
            <p>You now own : {`Python Course`}</p>
            <Link href={`/`}>
                <button className="p-3 bg-black text-white font-bold rounded-2xl">Home</button>
            </Link>
            
        </div>
    </> );
}
 
export default PaymentSuccess;