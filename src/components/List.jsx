import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

export default function List() {
  const items = useSelector(state => state.items);
  const filter = useSelector(state => state.filter);
  const dispatch = useDispatch();

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <ul>
      {filteredItems.map(item => (
        <li key={item.id}>
          <strong>{item.name}</strong> - {item.description}
          <button onClick={() => dispatch({ type: 'SET_EDIT_ITEM', payload: item })}>
            Edit
          </button>
          <button onClick={() => dispatch({ type: 'DELETE_ITEM', payload: item.id })}>
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
}
