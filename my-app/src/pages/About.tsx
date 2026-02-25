import React from "react";
import Navbar from "./Navbar";

const About: React.FC = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 p-8 pt-[80px]">
        <h1 className="text-4xl font-bold text-center">About Us</h1>
      </div>
    </>
  );
};

export default About;