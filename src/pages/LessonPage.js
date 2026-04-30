import { useParams } from "react-router-dom";
import courses from "../data/courses";
import LessonDetail from "../components/LessonDetail";

function LessonPage() {
  const { courseId, lessonId } = useParams();

  const course = courses.find((c) => c.id === parseInt(courseId));
  const lesson = course?.lessons.find(
    (l) => l.id === parseInt(lessonId)
  );

  if (!lesson) return <h2>Lesson not found</h2>;

  return <LessonDetail lesson={lesson} />;
}

export default LessonPage;