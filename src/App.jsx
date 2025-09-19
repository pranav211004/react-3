// App.js or any component file
import React from 'react';

// Base class: Person
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  displayInfo() {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}

// Subclass: Student
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  displayInfo() {
    return `${super.displayInfo()}, Course: ${this.course}`;
  }
}

// Subclass: Teacher
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  displayInfo() {
    return `${super.displayInfo()}, Subject: ${this.subject}`;
  }
}

// React functional component
const App = () => {
  // Creating instances
  const student = new Student("Alice", 20, "Computer Science");
  const teacher = new Teacher("Mr. Smith", 45, "Mathematics");

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Person Class Hierarchy</h2>

      <h3>Student Info:</h3>
      <p>{student.displayInfo()}</p>

      <h3>Teacher Info:</h3>
      <p>{teacher.displayInfo()}</p>
    </div>
  );
};

export default App;
