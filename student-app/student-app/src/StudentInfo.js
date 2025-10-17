import React, { useState, useEffect } from "react";

export default function StudentInfo() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const student = {
    name: "Nithu",
    age: 21,
    course: "B.Tech Computer Science",
    email: "nithu@example.com",
  };

  return (
    <div
      className={`flex ${
        isMobile ? "flex-col" : "flex-row"
      } items-start gap-4 p-4 border rounded-xl shadow-md max-w-2xl mx-auto mt-6`}
    >
      <div className="flex-shrink-0">
        <img
          src="https://via.placeholder.com/120"
          alt="Student Avatar"
          className="rounded-full border"
        />
      </div>

      <div className="flex flex-col justify-center">
        <h2 className="text-xl font-semibold mb-1">{student.name}</h2>
        <p className="text-gray-700">Age: {student.age}</p>
        <p className="text-gray-700">Course: {student.course}</p>
        <p className="text-gray-700">Email: {student.email}</p>
      </div>
    </div>
  );
}
