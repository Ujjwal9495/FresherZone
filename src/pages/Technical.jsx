import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Database, Server, Cpu } from 'lucide-react';

const technicalTopics = [
    {
        topic: "Operating Systems",
        icon: <Cpu size={20} />,
        questions: [
            { id: 1, question: "What is the difference between Process and Thread?", answer: "A process is a program in execution, whereas a thread is a segment of a process. Processes are independent, while threads share memory." },
            { id: 2, question: "Explain Deadlock conditions.", answer: "Deadlock happens when four conditions are met: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait." },
            { id: 3, question: "What is Virtual Memory?", answer: "Virtual memory is a storage allocation scheme that allows secondary memory to be addressed as though it were the main memory." }
        ]
    },
    {
        topic: "DBMS",
        icon: <Database size={20} />,
        questions: [
            { id: 4, question: "What is Normalization?", answer: "Normalization is the process of organizing data in a database to reduce redundancy and improve data integrity." },
            { id: 5, question: "Difference between SQL and NoSQL?", answer: "SQL databases are relational and table-based, while NoSQL databases are non-relational and document, key-value, graph, or wide-column stores." }
        ]
    },
    {
        topic: "OOPS",
        icon: <Server size={20} />,
        questions: [
            { id: 6, question: "What are the 4 pillars of OOPS?", answer: "Encapsulation, Abstraction, Inheritance, and Polymorphism." },
            { id: 7, question: "What is Polymorphism?", answer: "Polymorphism allows objects to be treated as instances of their parent class. It means 'many forms'." }
        ]
    }
];

const Technical = () => {
    const [openTopic, setOpenTopic] = useState(null);

    const toggleTopic = (index) => {
        setOpenTopic(openTopic === index ? null : index);
    };

    return (
        <div style={{ backgroundColor: 'var(--background-color)', minHeight: '100vh', padding: '3rem 0' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Technical Interview Questions</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Core CS fundamentals for technical rounds.</p>
                </div>

                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    {technicalTopics.map((section, idx) => (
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
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    {openTopic === idx ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                                    <div style={{ color: 'var(--primary-color)' }}>{section.icon}</div>
                                    <span style={{ fontSize: '1.1rem' }}>{section.topic}</span>
                                </div>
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

                            {openTopic === idx && (
                                <div style={{ borderTop: '1px solid var(--border-color)' }}>
                                    {section.questions.map((q, qIdx) => (
                                        <div key={q.id} style={{
                                            padding: '1.5rem',
                                            borderBottom: qIdx !== section.questions.length - 1 ? '1px solid var(--border-color)' : 'none'
                                        }}>
                                            <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
                                                {q.question}
                                            </p>
                                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                                                {q.answer}
                                            </p>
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

export default Technical;
