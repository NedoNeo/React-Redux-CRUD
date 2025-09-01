import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export default function Form() {
  const dispatch = useDispatch();
  const editItem = useSelector(state => state.editItem);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  // Заполняем форму, если редактируем
  useEffect(() => {
    if (editItem) {
      setName(editItem.name);
      setDescription(editItem.description);
    } else {
      setName('');
      setDescription('');
    }
  }, [editItem]);

  const handleSave = () => {
    if (!name.trim()) return;
    if (editItem) {
      dispatch({ type: 'UPDATE_ITEM', payload: { ...editItem, name, description } });
    } else {
      dispatch({ type: 'ADD_ITEM', payload: { name, description } });
    }
    setName('');
    setDescription('');
  };

  const handleCancel = () => {
    dispatch({ type: 'CLEAR_EDIT_ITEM' });
  };

  return (
    <div>
      <input
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <button onClick={handleSave}>Save</button>

      {editItem && (
  <button
    onClick={() => {
      dispatch({ type: 'DELETE_ITEM', payload: editItem.id });
      dispatch({ type: 'CLEAR_EDIT_ITEM' });
    }}
  >
    Delete
  </button>
)}

    </div>
  );
}
