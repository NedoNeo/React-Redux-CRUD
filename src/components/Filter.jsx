import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

export default function Filter() {
  const dispatch = useDispatch();
  const filter = useSelector(state => state.filter);

  const handleChange = (e) => {
    dispatch({ type: 'SET_FILTER', payload: e.target.value });
  };

  return (
    <input
      type="text"
      placeholder="Filter by name..."
      value={filter}
      onChange={handleChange}
    />
  );
}
