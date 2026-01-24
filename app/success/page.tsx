const PaymentSuccess = () => {
    return ( <>
        <div className="flex flex-col justify-center items-center h-screen gap-3">
            <h1 className="font-bold text-4xl">
                Payment is Successfull!
            </h1>
            <p>You now own : {`Python Course`}</p>
        </div>
    </> );
}
 
export default PaymentSuccess;