import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Mail } from 'lucide-react';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock login - just navigate home for now
        navigate('/');
    };

    return (
        <div style={{
            minHeight: '80vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'var(--background-color)',
            padding: '1rem'
        }}>
            <div style={{
                backgroundColor: 'var(--card-background)',
                padding: '2.5rem',
                borderRadius: 'var(--border-radius-lg)',
                boxShadow: 'var(--shadow-lg)',
                width: '100%',
                maxWidth: '400px',
                border: '1px solid var(--border-color)'
            }}>
                <h2 style={{
                    fontSize: '1.8rem',
                    fontWeight: 700,
                    textAlign: 'center',
                    marginBottom: '0.5rem',
                    color: 'var(--text-primary)'
                }}>
                    {isLogin ? 'Welcome Back' : 'Create Account'}
                </h2>
                <p style={{
                    textAlign: 'center',
                    color: 'var(--text-secondary)',
                    marginBottom: '2rem'
                }}>
                    {isLogin ? 'Enter your credentials to access your account' : 'Sign up to start your preparation journey'}
                </p>

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div style={{ marginBottom: '1.5rem', position: 'relative' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>Full Name</label>
                            <div style={{ position: 'relative' }}>
                                <User size={18} color="var(--text-secondary)" style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)' }} />
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem 1rem 0.75rem 3rem',
                                        borderRadius: 'var(--border-radius-md)',
                                        border: '1px solid var(--border-color)',
                                        outline: 'none',
                                        backgroundColor: 'var(--background-color)',
                                        color: 'var(--text-primary)'
                                    }}
                                    required
                                />
                            </div>
                        </div>
                    )}

                    <div style={{ marginBottom: '1.5rem', position: 'relative' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>Email Address</label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={18} color="var(--text-secondary)" style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)' }} />
                            <input
                                type="email"
                                placeholder="name@example.com"
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem 0.75rem 3rem',
                                    borderRadius: 'var(--border-radius-md)',
                                    border: '1px solid var(--border-color)',
                                    outline: 'none',
                                    backgroundColor: 'var(--background-color)',
                                    color: 'var(--text-primary)'
                                }}
                                required
                            />
                        </div>
                    </div>

                    <div style={{ marginBottom: '2rem', position: 'relative' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>Password</label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} color="var(--text-secondary)" style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)' }} />
                            <input
                                type="password"
                                placeholder="••••••••"
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem 0.75rem 3rem',
                                    borderRadius: 'var(--border-radius-md)',
                                    border: '1px solid var(--border-color)',
                                    outline: 'none',
                                    backgroundColor: 'var(--background-color)',
                                    color: 'var(--text-primary)'
                                }}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" style={{
                        width: '100%',
                        backgroundColor: 'var(--primary-color)',
                        color: 'white',
                        padding: '0.85rem',
                        borderRadius: 'var(--border-radius-md)',
                        fontWeight: 600,
                        fontSize: '1rem',
                        marginBottom: '1.5rem',
                        transition: 'background-color 0.2s'
                    }}
                        onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--primary-hover)'}
                        onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--primary-color)'}
                    >
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </button>
                </form>

                <div style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <span
                        onClick={() => setIsLogin(!isLogin)}
                        style={{
                            color: 'var(--primary-color)',
                            fontWeight: 600,
                            cursor: 'pointer'
                        }}
                    >
                        {isLogin ? 'Sign up' : 'Login'}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Login;
