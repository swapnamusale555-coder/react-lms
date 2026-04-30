import { useParams } from "react-router-dom";
import courses from "../data/courses";
import LessonList from "../components/LessonList";

function CourseDetails() {
  const { id } = useParams();

  const course = courses.find((c) => c.id === parseInt(id));

  if (!course) return <h2>Course not found</h2>;

  return (
    <div>
      <h2>{course.title}</h2>
      <p>{course.instructor}</p>
      <p>{course.description}</p>

      <LessonList lessons={course.lessons} courseId={course.id} />
    </div>
  );
}

export default CourseDetails;