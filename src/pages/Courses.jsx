function Courses() {
  const courses = [
    {
      id: 1,
      title: "Web Development",
      description: "Learn HTML, CSS and JavaScript."
    },
    {
      id: 2,
      title: "Java Programming",
      description: "Learn Java programming fundamentals."
    },
    {
      id: 3,
      title: "Python Programming",
      description: "Explore Python and its applications."
    },
    {
      id: 4,
      title: "Data Structures",
      description: "Understand important DSA concepts."
    }
  ];

  return (
    <section className="content">
      <h1>Our Courses</h1>

      <div className="course-container">
        {courses.map((course) => (
          <div className="course-card" key={course.id}>
            <h2>{course.title}</h2>
            <p>{course.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;