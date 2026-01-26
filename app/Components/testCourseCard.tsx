"use client";

const testData = 
   { email: "testEmail",
    parentFirst: "testPARFirst",
    parentLast: "testPARLast",
    phone: "phone",
    studentFirst: "studentFirst",
    studentLast: "studentLast",
    age: "12",
    codingLevel: "beginner",
    course: "test-slug",
    location: "colombo",}
  

const handlePurchase = async (slug: string) => {
  const res = await fetch("/api/order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productSlug: slug  , testData : testData}),
  });

  const urlData = await res.json();
//   alert(urlData.url);
  window.location.href = urlData.url;
};

const TestCard = ({ data }: any) => {
  return (
    <div className="flex flex-col gap-3 justify-center items-center border p-3 rounded-xl border-gray-300">
      <h1 className="text-3xl font-bold">{data.title}</h1>
      <h2>{data.Subheading}</h2>
      <img
        src={`https://picsum.photos/1920/1080`}
        alt=""
        className="w-lg min-h-80 max-h-auto"
      />
      <span className="line-through text-red-500">{data.Actual_Price}</span>
      <span>{`Price : $${data.Discounted_Price}`}</span>

      <button
        className="border-2 rounded-2xl p-3 bg-black text-white font-bold hover:border-2 hover:bg-white hover:text-black"
        onClick={() => handlePurchase(data.slug)}
      >
        Purchase Test
      </button>
    </div>
  );
};

export default TestCard;

const getRandomImage = () => {
  return "https://picsum.photos/1920/1080";
};
