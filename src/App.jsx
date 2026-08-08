import React from 'react';
import StudentCard from './StudentCard';

// Requirement 3 & 4: Array with details for 6 students
const studentsData = [
  {
    id: 1,
    name: 'Aarav Sharma',
    rollNo: 'CS2026-01',
    course: 'Computer Science',
    skills: ['React', 'JavaScript', 'Node.js'],
    image: 'https://i.pravatar.cc/150?img=11',
  },
  {
    id: 2,
    name: 'Ananya Verma',
    rollNo: 'CS2026-02',
    course: 'Information Technology',
    skills: ['Python', 'Django', 'SQL'],
    image: 'https://i.pravatar.cc/150?img=5',
  },
  {
    id: 3,
    name: 'Rohan Mehta',
    rollNo: 'CS2026-03',
    course: 'Data Science',
    skills: ['Python', 'Pandas', 'Machine Learning'],
    image: 'https://i.pravatar.cc/150?img=12',
  },
  {
    id: 4,
    name: 'Priya Nair',
    rollNo: 'CS2026-04',
    course: 'Cybersecurity',
    skills: ['Linux', 'Networking', 'Ethical Hacking'],
    image: 'https://i.pravatar.cc/150?img=9',
  },
  {
    id: 5,
    name: 'Vikram Patel',
    rollNo: 'CS2026-05',
    course: 'Software Engineering',
    skills: ['Java', 'Spring Boot', 'Docker'],
    image: 'https://i.pravatar.cc/150?img=13',
  },
  {
    id: 6,
    name: 'Sneha Gupta',
    rollNo: 'CS2026-06',
    course: 'Artificial Intelligence',
    skills: ['PyTorch', 'Deep Learning', 'C++'],
    image: 'https://i.pravatar.cc/150?img=20',
  },
];

function App() {
  return (
    <div style={appStyles.container}>
      <header style={appStyles.header}>
        <h1 style={appStyles.title}>Student Profile Directory</h1>
        <p style={appStyles.subtitle}>
          Click on any profile to toggle detailed course information and skills.
        </p>
      </header>

      {/* Grid displaying 6 student cards */}
      <div style={appStyles.grid}>
        {studentsData.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            rollNo={student.rollNo}
            course={student.course}
            skills={student.skills}
            image={student.image}
          />
        ))}
      </div>
    </div>
  );
}

const appStyles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#F3F4F6',
    padding: '40px 20px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  title: {
    margin: '0 0 8px 0',
    color: '#111827',
    fontSize: '2rem',
  },
  subtitle: {
    margin: 0,
    color: '#6B7280',
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '24px',
    justifyContent: 'center',
    maxWidth: '1200px',
    margin: '0 auto',
  },
};

export default App;