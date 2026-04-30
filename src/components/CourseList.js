/*import courses from "../data/courses";
import CourseCard from "./CourseCard";

function CourseList() {
  return (
    <div>
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}

export default CourseList;*/

import courses from "../data/courses";
import CourseCard from "./CourseCard";

function CourseList() {
  return (
    <div style={styles.container}>
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap"
  }
};

export default CourseList;