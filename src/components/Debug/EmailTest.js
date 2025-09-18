// src/components/Debug/EmailTest.js
import React, { useState } from 'react';
import { sendPasswordEmail } from '../../services/emailService';

const EmailTest = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [result, setResult] = useState('');

  const testEmail = async () => {
    const password = 'TEST1234';
    const success = await sendPasswordEmail(email, password, name);
    
    if (success) {
      setResult('Email sent successfully! Check your inbox.');
    } else {
      setResult('Failed to send email. Check console for details.');
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px' }}>
      <h3>Test Email Configuration</h3>
      <div>
        <label>Test Email: </label>
        <input 
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter test email address"
        />
      </div>
      <div>
        <label>Name: </label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter test name"
        />
      </div>
      <button onClick={testEmail}>Test Email</button>
      {result && <p>{result}</p>}
    </div>
  );
};

export default EmailTest;