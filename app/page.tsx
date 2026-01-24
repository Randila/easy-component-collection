export default async function Home({searchParams} : any) {
  const {canceled} = await searchParams
  const price = 49.99;
  const img = getRandomImage();

  if(canceled){
    console.log(
      'Order canceled -- continue to shop around and checkout when youre ready'
    )
  }
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <div className="flex flex-col gap-3 justify-center items-center border p-3 rounded-xl border-gray-300">
        <h1 className="text-3xl font-bold">Product Title</h1>
        <h2>small description</h2>
        <img
          src={"https://picsum.photos/1920/1080"}
          alt=""
          className="w-lg min-h-80 max-h-auto"
        />
        <span>{`Price : $${price}`}</span>
        <pre className="after:content-['*']">{JSON.stringify(canceled , null , 2)}</pre>
        <form action="/api/checkout_sessions" method="POST">
        <button className="border-2 rounded-2xl p-3 bg-black text-white font-bold hover:border-2 hover:bg-white hover:text-black">Purchase</button>
        </form>
      </div>
    </div>
  );
}

export async function getRandomImage() {
  const img = await fetch("https://picsum.photos/1920/1080");
  return img;
}
