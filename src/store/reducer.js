const initialState = {
  items: [
    { id: 1, name: 'Test 1', description: '...' },
    { id: 2, name: 'Another Item', description: '...' }
  ],
  editItem: null,
  filter: '' 
};


// Редьюсер
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        items: [...state.items, { ...action.payload, id: Date.now() }]
      };
      case 'SET_FILTER':
  return {
    ...state,
    filter: action.payload
  };
    case 'DELETE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };
    case 'SET_EDIT_ITEM':
      return {
        ...state,
        editItem: action.payload
      };
    case 'CLEAR_EDIT_ITEM':
      return {
        ...state,
        editItem: null
      };
    case 'UPDATE_ITEM':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id ? action.payload : item
        ),
        editItem: null
      };
    default:
      return state;
  }
}
