// import { ReactNode } from "react";

// interface HomePageProps {
//   children: ReactNode;
// }

const HomePage = () => {
  return (
    <div className="h-[300vh] bg-orange-300">
      <div>Hello World!</div>
      <SVG />
    </div>
  );
};

const SVG = () => {
  return (
    <svg className="100vw h-[100vh + 600px]">
      <path
        fill="none"
        stroke="red"
        d="M 10,30
       A 20,20 0,0,1 50,30
       A 20,20 0,0,1 90,30
       Q 90,60 50,90
       Q 10,60 10,30 z"
      />
    </svg>
  );
};

export default HomePage;
