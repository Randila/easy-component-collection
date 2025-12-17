'use client'
import { useState } from "react"
const SanityPage = () => {
    const [apiData , setApiData] = useState(null)

    const callApi = async ()=>{
        const res = await fetch("/api/hello")
        const data = await res.json()
        setApiData(data);
    }
    return ( <> Sanity Page!
    <br />
    <button onClick={callApi} className="border p-5 rounded-2xl">
        call api
    </button>
    <pre>{JSON.stringify(apiData, null , 2)}</pre>
      </> );
}
 
export default SanityPage;