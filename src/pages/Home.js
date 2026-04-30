/*import CourseList from "../components/CourseList";

function Home() {
  return (
    <div>
      <h1>All Courses</h1>
      <CourseList />
    </div>
  );
}

export default Home;*/


/*function Home() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>All Courses</h1>
      <CourseList />
    </div>
  );
}

export default Home;*/

import { useState } from "react";
import CourseList from "../components/CourseList";

function Home() {
  const [showCourses, setShowCourses] = useState(true); // ✅ state

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>All Courses</h1>

      {/* 🔘 BUTTON */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button onClick={() => setShowCourses(!showCourses)}>
          {showCourses ? "Hide Courses" : "Show Courses"}
        </button>
      </div>

      {/* ✅ CONDITIONAL RENDERING */}
      {showCourses && <CourseList />}
    </div>
  );
}

export default Home;