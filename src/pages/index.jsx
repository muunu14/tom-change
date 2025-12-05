// import React from "react";
// import { Header } from "@/components/TomPortfolio/Header";
// import { Hero } from "@/components/TomPortfolio/Hero";
// import { About } from "@/components/TomPortfolio/About";
// import { Skills } from "@/components/TomPortfolio/Skills";
// import { Experience } from "@/components/TomPortfolio/Experience";
// import { Work } from "@/components/TomPortfolio/Work";
// import { Contact } from "@/components/TomPortfolio/Contact";
// import { Footer } from "@/components/TomPortfolio/Footer";

// export const Home = () => {
//   return (
//     <div className="w-full flex flex-col">
//       <Header />
//       <Hero />
//       <About />
//       <Skills />
//       <Experience />
//       <Work />
//       <Contact />
//       <Footer />
//     </div>
//   );
// };

// export default Home;

import React from "react";
import { Board } from "@/components/ToDoList/Board";

export const index = () => {
  return (
    <div className="w-full h-[1024px] flex  justify-center bg-[#F3F4F6]">
      <Board />
    </div>
  );
};

export default index;
