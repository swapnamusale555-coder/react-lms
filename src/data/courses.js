const courses = [
  {
    id: 1,
    title: "React Basics",
    instructor: "Ankita mam",
    description: "Learn React Course for beginners",
    lessons: [
      { id: 1, title: "Introduction", content: "Welcome to React. React is a powerful JavaScript library used for building user interfaces, especially for single-page applications. It allows developers to create reusable components, manage state efficiently, and build fast and interactive web applications. In this lesson, you will understand what React is, why it is used, and how it simplifies frontend development compared to traditional methods." },
      { id: 2, title: "Components", content: "Components are building blocks.Components are the core building blocks of a React application. Each component represents a part of the UI and can be reused multiple times. There are two types of components: functional components and class components. In modern React, functional components are widely used along with hooks. Components help in organizing code, improving readability, and making the application scalable." }
    ]
  },
  {
    id: 2,
    title: "JavaScript Advanced",
    instructor: "Baby Jhon",
    description: "Master advanced JavaScript concepts",
    lessons: [

     {
  id: 1,
  title: "Closures",
  content: "A closure in JavaScript is a concept where an inner function has access to variables of its outer function even after the outer function has finished executing. This allows data to be preserved and used later, which is very useful in real-world applications like data privacy and function factories. Closures help in maintaining state and are commonly used in event handlers, callbacks, and modules. Understanding closures is important because they form the foundation of many advanced JavaScript patterns."
},
      {
  id: 2,
  title: "Promises",
  content: "Promises in JavaScript are used to handle asynchronous operations such as API calls, file loading, or timers. A promise represents a value that may be available now, in the future, or never. It has three states: pending, fulfilled, and rejected. Promises make code cleaner and easier to manage compared to traditional callback functions. Using methods like .then() and .catch(), developers can handle success and error cases effectively. Promises are a key part of modern JavaScript and are widely used along with async and await for better readability."
},
    ]
  }
];

export default courses;