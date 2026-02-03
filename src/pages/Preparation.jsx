import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Book, Users, MessageSquare } from 'lucide-react';

const Preparation = () => {
    const resources = [
        {
            title: "DSA Sheet",
            desc: "Curated 450+ questions to master Data Structures.",
            icon: <Code size={32} color="#2563eb" />,
            link: "/dsa",
            color: "#eff6ff"
        },
        {
            title: "Aptitude & Logical",
            desc: "Practice quantitative aptitude and logical reasoning.",
            icon: <Book size={32} color="#f59e0b" />,
            link: "/aptitude",
            color: "#fef3c7"
        },
        {
            title: "Technical Interview",
            desc: "CS Fundamentals: OS, DBMS, OOPs notes.",
            icon: <Users size={32} color="#10b981" />,
            link: "/technical",
            color: "#d1fae5"
        },
        {
            title: "HR Questions",
            desc: "Common HR questions and how to answer them.",
            icon: <MessageSquare size={32} color="#ef4444" />,
            link: "/hr",
            color: "#fee2e2"
        }
    ];

    return (
        <div style={{ backgroundColor: 'var(--background-color)', minHeight: '100vh', padding: '3rem 0' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--text-primary)' }}>Preparation Zone</h1>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        Everything you need to crack your next interview. From coding problems to behavioral questions.
                    </p>
                </div>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    {resources.map((res, idx) => (
                        <Link key={idx} to={res.link} style={{ textDecoration: 'none' }}>
                            <div
                                style={{
                                    backgroundColor: 'var(--card-background)',
                                    padding: '2rem',
                                    borderRadius: 'var(--border-radius-lg)',
                                    border: '1px solid var(--border-color)',
                                    boxShadow: 'var(--shadow-sm)',
                                    height: '100%',
                                    transition: 'transform 0.2s, box-shadow 0.2s',
                                    textAlign: 'center'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                                }}
                            >
                                <div style={{
                                    backgroundColor: res.color,
                                    width: '64px',
                                    height: '64px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    margin: '0 auto 1.5rem'
                                }}>
                                    {res.icon}
                                </div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{res.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{res.desc}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Preparation;
