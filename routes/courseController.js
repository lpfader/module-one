let courses = [
  { id: 1, name: "Intro to Programming", credits: 3 }
];

exports.getCourse = (req, res) => {
  const course = courses.find(c => c.id == req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });
  res.json(course);
};

exports.createCourse = (req, res) => {
  const newCourse = {
    id: courses.length + 1,
    name: req.body.name,
    credits: req.body.credits
  };
  courses.push(newCourse);
  res.status(201).json(newCourse);
};

exports.updateCourse = (req, res) => {
  const course = courses.find(c => c.id == req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });

  course.name = req.body.name ?? course.name;
  course.credits = req.body.credits ?? course.credits;

  res.json(course);
};

exports.deleteCourse = (req, res) => {
  courses = courses.filter(c => c.id != req.params.id);
  res.json({ message: "Course deleted" });
};
