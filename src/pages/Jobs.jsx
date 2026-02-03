import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import JobCard from '../components/JobCard';
import { jobs } from '../data/jobs';

const Jobs = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRole, setSelectedRole] = useState('');
    const [selectedLocation, setSelectedLocation] = useState('');

    const filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.company.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = selectedRole ? job.title.includes(selectedRole) : true;
        const matchesLocation = selectedLocation ? job.location.includes(selectedLocation) : true;
        return matchesSearch && matchesRole && matchesLocation;
    });

    const roles = [...new Set(jobs.map(job => job.title))];
    const locations = [...new Set(jobs.map(job => job.location.split(',')[0].trim()))];

    return (
        <div style={{ backgroundColor: 'var(--background-color)', minHeight: '100vh', padding: '2rem 0' }}>
            <div className="container">
                <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Find Your Dream Job</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Browse through hundreds of job openings from top companies.</p>
                </div>

                {/* Search Bar */}
                <div style={{
                    maxWidth: '600px',
                    margin: '0 auto 2rem',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center'
                }}>
                    <Search size={20} color="var(--text-secondary)" style={{ position: 'absolute', left: '1rem' }} />
                    <input
                        type="text"
                        placeholder="Search by role or company..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem 0.75rem 3rem',
                            borderRadius: 'var(--border-radius-md)',
                            border: '1px solid var(--border-color)',
                            fontSize: '1rem',
                            outline: 'none',
                            boxShadow: 'var(--shadow-sm)',
                            backgroundColor: 'var(--card-background)',
                            color: 'var(--text-primary)'
                        }}
                    />
                </div>

                <div className="flex" style={{ gap: '2rem', alignItems: 'flex-start' }}>
                    {/* Filters Sidebar */}
                    <aside style={{
                        width: '250px',
                        backgroundColor: 'var(--card-background)',
                        padding: '1.5rem',
                        borderRadius: 'var(--border-radius-lg)',
                        border: '1px solid var(--border-color)',
                        display: 'none' // Hidden on mobile by default, handled largely by media queries in real CSS
                    }} className="sidebar-desktop">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                            <Filter size={20} />
                            <h3 style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Filters</h3>
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Role</h4>
                            <select
                                style={{
                                    width: '100%',
                                    padding: '0.5rem',
                                    borderRadius: '4px',
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: 'var(--card-background)',
                                    color: 'var(--text-primary)'
                                }}
                                value={selectedRole}
                                onChange={(e) => setSelectedRole(e.target.value)}
                            >
                                <option value="">All Roles</option>
                                {roles.map((role, idx) => (
                                    <option key={idx} value={role}>{role}</option>
                                ))}
                            </select>
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Location</h4>
                            <select
                                style={{
                                    width: '100%',
                                    padding: '0.5rem',
                                    borderRadius: '4px',
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: 'var(--card-background)',
                                    color: 'var(--text-primary)'
                                }}
                                value={selectedLocation}
                                onChange={(e) => setSelectedLocation(e.target.value)}
                            >
                                <option value="">All Locations</option>
                                {locations.map((loc, idx) => (
                                    <option key={idx} value={loc}>{loc}</option>
                                ))}
                            </select>
                        </div>
                    </aside>

                    {/* Job Grid */}
                    <main style={{ flex: 1 }}>
                        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                            {filteredJobs.length > 0 ? (
                                filteredJobs.map(job => (
                                    <JobCard key={job.id} job={job} />
                                ))
                            ) : (
                                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                                    <p>No jobs found matching your criteria.</p>
                                </div>
                            )}
                        </div>
                    </main>
                </div>
            </div>

            {/* Quick responsive fix for sidebar visibility */}
            <style>{`
        @media (min-width: 768px) {
          .sidebar-desktop {
            display: block !important;
          }
        }
      `}</style>
        </div>
    );
};

export default Jobs;
