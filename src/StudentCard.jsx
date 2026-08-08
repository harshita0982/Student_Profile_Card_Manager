import React, { useState } from 'react';

const StudentCard = ({ name, rollNo, course, skills, image }) => {
    // Requirement 7 & 8: State to toggle details visibility
    const [showDetails, setShowDetails] = useState(false);

    const toggleDetails = () => {
        setShowDetails((prev) => !prev);
    };

    return (
        <div style={styles.card}>
            <img src={image} alt={`${name}'s profile`} style={styles.avatar} />
            <h2 style={styles.name}>{name}</h2>
            <p style={styles.roll}>Roll No: {rollNo}</p>

            {/* Button to show/hide details */}
            <button style={styles.button} onClick={toggleDetails}>
                {showDetails ? 'Hide Details' : 'Show Details'}
            </button>

            {/* Conditional rendering based on state */}
            {showDetails && (
                <div style={styles.detailsContainer}>
                    <p style={styles.course}>
                        <strong>Course:</strong> {course}
                    </p>
                    <div style={styles.skillsContainer}>
                        <strong>Skills:</strong>
                        <div style={styles.badgeGroup}>
                            {skills.map((skill, index) => (
                                <span key={index} style={styles.badge}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// Inline Styles for simplicity
const styles = {
    card: {
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        padding: '20px',
        width: '280px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        textAlign: 'center',
        transition: 'transform 0.2s ease',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    avatar: {
        width: '100px',
        height: '100px',
        borderRadius: '50%',
        objectFit: 'cover',
        marginBottom: '12px',
        border: '3px solid #4F46E5',
    },
    name: {
        margin: '8px 0 4px 0',
        fontSize: '1.25rem',
        color: '#111827',
    },
    roll: {
        margin: '0 0 16px 0',
        color: '#6B7280',
        fontSize: '0.9rem',
    },
    button: {
        backgroundColor: '#4F46E5',
        color: '#ffffff',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: '600',
        transition: 'background-color 0.2s ease',
    },
    detailsContainer: {
        marginTop: '16px',
        paddingTop: '16px',
        borderTop: '1px solid #E5E7EB',
        width: '100%',
        textAlign: 'left',
    },
    course: {
        margin: '0 0 8px 0',
        color: '#374151',
        fontSize: '0.95rem',
    },
    skillsContainer: {
        color: '#374151',
        fontSize: '0.95rem',
    },
    badgeGroup: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '6px',
        marginTop: '8px',
    },
    badge: {
        backgroundColor: '#EEF2FF',
        color: '#4338CA',
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '0.8rem',
        fontWeight: '500',
    },
};

export default StudentCard;