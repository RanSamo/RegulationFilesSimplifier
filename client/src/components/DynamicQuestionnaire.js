import React, { useState } from 'react';

const DynamicQuestionnaire = ({ onSubmit }) => {
  const [size, setSize] = useState('');
  const [capacity, setCapacity] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!size || isNaN(size) || Number(size) <= 0) {
      errs.size = 'Please enter a valid size (positive number)';
    }
    if (!capacity || isNaN(capacity) || Number(capacity) <= 0) {
      errs.capacity = 'Please enter a valid capacity (positive number)';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      if (onSubmit) {
        onSubmit({ size: Number(size), capacity: Number(capacity) });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: '0 auto' }}>
      <h2>Business Questionnaire</h2>
      <div style={{ marginBottom: 16 }}>
        <label>
          Size (m<sup>2</sup>):
          <input
            type="number"
            min="0"
            step="any"
            value={size}
            onChange={e => setSize(e.target.value)}
            style={{ marginLeft: 8, width: 120 }}
          />
        </label>
        {errors.size && (
          <div style={{ color: 'red', fontSize: 12 }}>{errors.size}</div>
        )}
      </div>
      <div style={{ marginBottom: 16 }}>
        <label>
          Capacity (number of people):
          <input
            type="number"
            min="0"
            step="1"
            value={capacity}
            onChange={e => setCapacity(e.target.value)}
            style={{ marginLeft: 8, width: 120 }}
          />
        </label>
        {errors.capacity && (
          <div style={{ color: 'red', fontSize: 12 }}>{errors.capacity}</div>
        )}
      </div>
      <button type="submit">Submit</button>
    </form>
  );
};

export default DynamicQuestionnaire;
