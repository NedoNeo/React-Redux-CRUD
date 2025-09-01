# React Redux CRUD with Edit, Delete, and Live Search Filter

A simple React + Redux application that supports adding, editing, and deleting items, along with a live text filter to display only matching items without modifying the underlying data.

## Features

- **Add Items** — Fill in the form and click **Save** to add a new item to the list.
- **Edit Items** — Click **Edit** on any item to load its data into the form, modify it, and save changes.
- **Cancel Editing** — Click **Cancel** to clear the form and switch back to add mode.
- **Delete Items** — Remove an item from the list by clicking the delete icon.
- **Live Search Filter** — Type in the filter field to instantly see only the items whose names contain the search text.
- **State Management with Redux** — All data and UI states are stored in Redux.

## Tech Stack

- **React** — UI components
- **Redux** — Global state management
- **React Redux Hooks** (`useSelector`, `useDispatch`) — State access and dispatching actions
- **JavaScript (ES6)**

## How It Works

1. **Form Component**
   - Handles adding and editing items.
   - Controlled inputs that sync with Redux `editItem` state.

2. **List Component**
   - Displays items from Redux `items` state.
   - Applies filter from Redux `filter` state before rendering.
   - Allows editing and deleting items.

3. **Filter Component**
   - A simple text input.
   - Dispatches `SET_FILTER` action on each keystroke.
   - Does not modify `items` in Redux — filtering happens only in rendering logic.

4. **Redux Store**
   ```js
   {
     items: [
       { id: 1, name: 'Test 1', description: '...' },
       { id: 2, name: 'Test 2', description: '...' }
     ],
     editItem: null,
     filter: ''
   }
