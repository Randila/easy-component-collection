const portabletextComponents = {
  block: {
    normal:({children}:any)=>(
        <p className="font-poppins">
            {children}
        </p>
    ),
    h1 : ({children} :any) =>(
        <h1 className="font-poppins text-6xl">
            {children}
        </h1>
    ),
    h2 : ({children} :any) =>(
        <h1 className="font-poppins text-5xl">
            {children}
        </h1>
    ),
    h3 : ({children} :any) =>(
        <h1 className="font-poppins text-4xl">
            {children}
        </h1>
    ),
    h4 : ({children} :any) =>(
        <h1 className="font-poppins text-3xl">
            {children}
        </h1>
    ),
    h5 : ({children} :any) =>(
        <h1 className="font-poppins text-2xl">
            {children}
        </h1>
    ),
    h6 : ({children} :any) =>(
        <h1 className="font-poppins text-xl">
            {children}
        </h1>
    )
  },
  marks: {
    strong : ({children}:any)=>(
        <strong className="font-bold">
            {children}
        </strong>
    ),
  },
  list: {
    bullet: ({children}:any)=> (
        <ul className="list-disc pl-6 space-y-2">
            {children}
        </ul>
    ), 
    number : ({children}:any)=>(
        <ol className="list-decimal pl-6 space-y-2">
            {children}
        </ol>
    )
  },
  listItem:{
    bullet:({children}:any) =>(
        <li className="leading-relaxed">
            {children}
        </li>
    ),
    number:({children}:any) => (
        <li className="leading-relaxed">
            {children}
        </li>
    )   
  }
};

export default portabletextComponents;
