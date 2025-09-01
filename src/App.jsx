import React from 'react';
import { Provider } from 'react-redux';
import store from './store';
import Form from './components/Form';
import List from './components/List';
import Filter from './components/Filter';

export default function App() {
  return (
    <Provider store={store}>
      <h1>Items</h1>
      <Filter />
      <Form />
      <List />
    </Provider>
  );
}
