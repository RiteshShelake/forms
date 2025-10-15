import React, { useState } from 'react';

const StudentForm = () => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    rollNumber: '',
    course: '',
    year: ''
  });
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('Submitting...');
    try {
      // Change URL if your backend runs on different host/port
      const res = await fetch('http://localhost:5000/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          ...form,
          year: form.year ? Number(form.year) : undefined
        })
      });
      const data = await res.json();
      if (data.success) {
        setMessage('Student saved successfully!');
        setForm({ firstName:'', lastName:'', email:'', rollNumber:'', course:'', year:'' });
      } else {
        setMessage('Error: ' + (data.message || 'Could not save'));
      }
    } catch (err) {
      console.error(err);
      setMessage('Network error: could not reach backend');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    border: '2px solid #e5e7eb',
    borderRadius: '12px',
    fontSize: '16px',
    transition: 'all 0.2s ease',
    backgroundColor: '#ffffff',
    outline: 'none',
    boxSizing: 'border-box'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#374151',
    fontSize: '14px'
  };

  const getMessageStyle = () => {
    const baseStyle = {
      padding: '12px 16px',
      borderRadius: '12px',
      marginTop: '20px',
      fontSize: '14px',
      fontWeight: '500',
      textAlign: 'center',
      transition: 'all 0.3s ease'
    };

    if (message.includes('successfully')) {
      return {
        ...baseStyle,
        backgroundColor: '#d1fae5',
        color: '#065f46',
        border: '1px solid #a7f3d0'
      };
    } else if (message.includes('Error') || message.includes('Network error')) {
      return {
        ...baseStyle,
        backgroundColor: '#fee2e2',
        color: '#991b1b',
        border: '1px solid #fca5a5'
      };
    } else {
      return {
        ...baseStyle,
        backgroundColor: '#fef3c7',
        color: '#92400e',
        border: '1px solid #fde68a'
      };
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div>
          <label style={labelStyle}>First Name *</label>
          <input 
            name="firstName" 
            value={form.firstName} 
            onChange={handleChange} 
            required 
            style={{
              ...inputStyle,
              '&:focus': {
                borderColor: '#667eea',
                boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)'
              }
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#667eea';
              e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e5e7eb';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>
        <div>
          <label style={labelStyle}>Last Name</label>
          <input 
            name="lastName" 
            value={form.lastName} 
            onChange={handleChange} 
            style={inputStyle}
            onFocus={(e) => {
              e.target.style.borderColor = '#667eea';
              e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e5e7eb';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>
      </div>

      <div>
        <label style={labelStyle}>Email Address *</label>
        <input 
          name="email" 
          type="email" 
          value={form.email} 
          onChange={handleChange} 
          required 
          style={inputStyle}
          onFocus={(e) => {
            e.target.style.borderColor = '#667eea';
            e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#e5e7eb';
            e.target.style.boxShadow = 'none';
          }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div>
          <label style={labelStyle}>Roll Number</label>
          <input 
            name="rollNumber" 
            value={form.rollNumber} 
            onChange={handleChange} 
            style={inputStyle}
            onFocus={(e) => {
              e.target.style.borderColor = '#667eea';
              e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e5e7eb';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>
        <div>
          <label style={labelStyle}>Year</label>
          <input 
            name="year" 
            type="number" 
            value={form.year} 
            onChange={handleChange} 
            style={inputStyle}
            onFocus={(e) => {
              e.target.style.borderColor = '#667eea';
              e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e5e7eb';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>
      </div>

      <div>
        <label style={labelStyle}>Course</label>
        <input 
          name="course" 
          value={form.course} 
          onChange={handleChange} 
          style={inputStyle}
          onFocus={(e) => {
            e.target.style.borderColor = '#667eea';
            e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#e5e7eb';
            e.target.style.boxShadow = 'none';
          }}
        />
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting}
        style={{
          background: isSubmitting 
            ? 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)' 
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          border: 'none',
          padding: '16px 32px',
          borderRadius: '12px',
          fontSize: '16px',
          fontWeight: '600',
          cursor: isSubmitting ? 'not-allowed' : 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
          transform: 'translateY(0)',
          marginTop: '10px'
        }}
        onMouseEnter={(e) => {
          if (!isSubmitting) {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
          }
        }}
        onMouseLeave={(e) => {
          if (!isSubmitting) {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
          }
        }}
      >
        {isSubmitting ? 'Saving...' : 'Save Student'}
      </button>

      {message && (
        <div style={getMessageStyle()}>
          {message}
        </div>
      )}
    </form>
  );
};

export default StudentForm;
