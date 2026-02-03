import React, { useState } from 'react';
import { ChevronDown, ChevronRight, MessageCircle } from 'lucide-react';

const hrQuestions = [
    {
        id: 1,
        question: "Tell me about yourself.",
        tip: "Keep it professional. Summarize your experience, key achievements, and why you are a good fit for this role. Don't recite your resume.",
        sample: "I am a recent Computer Science graduate with a passion for web development. I have built several projects using React and Node.js..."
    },
    {
        id: 2,
        question: "What are your weaknesses?",
        tip: "Choose a real weakness but explain how you are working to improve it. Avoid clichés like 'I work too hard'.",
        sample: "Sometimes I focus too much on details, which can slow down initial drafts. I'm learning to prioritize 'done' over 'perfect' for early iterations."
    },
    {
        id: 3,
        question: "Why should we hire you?",
        tip: "Align your skills with the job description. Mention specific achievements.",
        sample: "I have the exact skill set you were looking for (React, Java). In my last internship, I optimized page load speed by 30%..."
    },
    {
        id: 4,
        question: "Where do you see yourself in 5 years?",
        tip: "Show ambition but stay relevant to the career path.",
        sample: "I hope to grow into a Senior Developer role where I can lead projects and mentor junior developers."
    }
];

const HR = () => {
    const [openQuestion, setOpenQuestion] = useState(null);

    const toggleQuestion = (index) => {
        setOpenQuestion(openQuestion === index ? null : index);
    };

    return (
        <div style={{ backgroundColor: 'var(--background-color)', minHeight: '100vh', padding: '3rem 0' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>HR Interview Questions</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Common behavioral questions and how to answer them.</p>
                </div>

                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    {hrQuestions.map((q, idx) => (
                        <div key={q.id} style={{
                            marginBottom: '1rem',
                            backgroundColor: 'var(--card-background)',
                            borderRadius: 'var(--border-radius-md)',
                            boxShadow: 'var(--shadow-sm)',
                            border: '1px solid var(--border-color)',
                            overflow: 'hidden'
                        }}>
                            <div
                                onClick={() => toggleQuestion(idx)}
                                style={{
                                    padding: '1.5rem',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                    backgroundColor: openQuestion === idx ? 'var(--background-color)' : 'var(--card-background)',
                                    fontWeight: 600,
                                    color: 'var(--text-primary)',
                                    transition: 'background-color 0.2s'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    {openQuestion === idx ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                                    <MessageCircle size={20} color="var(--accent-color)" />
                                    <span style={{ fontSize: '1.1rem' }}>{q.question}</span>
                                </div>
                            </div>

                            {openQuestion === idx && (
                                <div style={{ borderTop: '1px solid var(--border-color)', padding: '1.5rem' }}>
                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--success-color)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Pro Tip</h4>
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{q.tip}</p>
                                    </div>
                                    <div style={{ backgroundColor: 'var(--background-color)', padding: '1rem', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)' }}>
                                        <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary-color)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Sample Answer</h4>
                                        <p style={{ color: 'var(--text-primary)', fontSize: '0.95rem', fontStyle: 'italic' }}>"{q.sample}"</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HR;
