import React, { useState } from 'react';
import { ChevronDown, ChevronRight, HelpCircle } from 'lucide-react';

const aptitudeTopics = [
    {
        topic: "Quantitative Aptitude",
        questions: [
            { id: 1, question: "A and B can do a work in 12 days, B and C in 15 days and C and A in 20 days. If A, B and C work together, they will complete the work in?", answer: "10 days" },
            { id: 2, question: "What is 20% of 50% of 75% of 80?", answer: "6" },
            { id: 3, question: "The average of 5 consecutive numbers is 20. What is the largest number?", answer: "22" }
        ]
    },
    {
        topic: "Logical Reasoning",
        questions: [
            { id: 4, question: "Look at this series: 2, 1, (1/2), (1/4), ... What number should come next?", answer: "(1/8)" },
            { id: 5, question: "SCD, TEF, UGH, ____, WKL", answer: "VIJ" }
        ]
    }
];

const Aptitude = () => {
    const [openTopic, setOpenTopic] = useState(null);

    const toggleTopic = (index) => {
        setOpenTopic(openTopic === index ? null : index);
    };

    return (
        <div style={{ backgroundColor: 'var(--background-color)', minHeight: '100vh', padding: '3rem 0' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Aptitude & Reasoning</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Practice quantitative aptitude and logical reasoning problems.</p>
                </div>

                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    {aptitudeTopics.map((section, idx) => (
                        <div key={idx} style={{
                            marginBottom: '1rem',
                            backgroundColor: 'var(--card-background)',
                            borderRadius: 'var(--border-radius-md)',
                            boxShadow: 'var(--shadow-sm)',
                            border: '1px solid var(--border-color)',
                            overflow: 'hidden'
                        }}>
                            <div
                                onClick={() => toggleTopic(idx)}
                                style={{
                                    padding: '1.5rem',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                    backgroundColor: openTopic === idx ? 'var(--background-color)' : 'var(--card-background)',
                                    fontWeight: 600,
                                    color: 'var(--text-primary)',
                                    transition: 'background-color 0.2s'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    {openTopic === idx ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                                    <span style={{ fontSize: '1.1rem' }}>{section.topic}</span>
                                    <span style={{
                                        backgroundColor: 'var(--background-color)',
                                        fontSize: '0.8rem',
                                        padding: '0.1rem 0.5rem',
                                        borderRadius: '1rem',
                                        color: 'var(--text-secondary)',
                                        border: '1px solid var(--border-color)'
                                    }}>
                                        {section.questions.length} Questions
                                    </span>
                                </div>
                            </div>

                            {openTopic === idx && (
                                <div style={{ borderTop: '1px solid var(--border-color)' }}>
                                    {section.questions.map((q, qIdx) => (
                                        <div key={q.id} style={{
                                            padding: '1.5rem',
                                            borderBottom: qIdx !== section.questions.length - 1 ? '1px solid var(--border-color)' : 'none'
                                        }}>
                                            <p style={{ fontWeight: 500, color: 'var(--text-primary)', marginBottom: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                                                <span style={{ color: 'var(--primary-color)' }}>Q{qIdx + 1}.</span> {q.question}
                                            </p>
                                            <div style={{
                                                marginTop: '1rem',
                                                backgroundColor: 'var(--background-color)',
                                                padding: '0.75rem',
                                                borderRadius: 'var(--border-radius-md)',
                                                border: '1px solid var(--border-color)'
                                            }}>
                                                <span style={{ fontSize: '0.9rem', color: 'var(--success-color)', fontWeight: 600 }}>Answer:</span>
                                                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>{q.answer}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Aptitude;
