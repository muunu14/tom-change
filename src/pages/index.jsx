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

import { useState } from "react";
import { Header } from "@/components/Todo/Header";
import { AddTask } from "@/components/Todo/AddTask";
import { Tab } from "@/components/Todo/Tab";
import { TaskList } from "@/components/Todo/TaskList";
import { Container } from "@/components/Todo/Container";

export const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState(["All"]);

  const addNewTask = (value) => {
    const newTask = {
      id: Date.now(),
      value,
    };
    setTasks((prev) => [...prev, newTask]);
  };
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, isDone: !task.isDone } : task
      )
    );
  };
  const filteredTaks = tasks.filter((task) => {
    if (filter === "Active") return !task.isDone;
    if (filter === "Completed") return task.isDone;
    return true;
  });

  return (
    <div className="bg-[#F3F4F6] w-full h-[100vh] flex justify-center">
      <div className="absolute top-[140px] pt-[24px] pr-[16px] pb-[24px] pl-[16px] gap-[40px] rounded-[6px] w-[377px] min-h-[290px] h-auto bg-white shadow-[0_0_12px_rgba(0,0,0,0.16)]">
        <div className="flex flex-col gap-[20px]">
          <div className="flex flex-col gap-[20px]">
            <Header />
            <AddTask onAdd={addNewTask} />
            <Tab setFilter={setFilter} filter={filter} />
          </div>
          <TaskList
            tasks={filteredTaks}
            onDelete={deleteTask}
            onToggle={toggleTask}
          />
          <Container />
          {/* {todoList.map} */}
        </div>
      </div>
    </div>
  );
};
export default Home;
