import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

// The real Firebase settings are masked in this public repo, so use a
// placeholder project with a valid URL format for the smoke test.
vi.mock('./Config/config', () => ({
  DB_CONFIG: {
    apiKey: 'test-api-key',
    projectId: 'demo-notes',
    databaseURL: 'https://demo-notes.firebaseio.com',
  },
}));

it('renders without crashing', () => {
  const div = document.createElement('div');
  ReactDOM.render(<App />, div);
  ReactDOM.unmountComponentAtNode(div);
});
