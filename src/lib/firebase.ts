import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';

const firebaseConfig = {
  apiKey: 'AIzaSyB4DMOYDodYqUo0N0f92PCNQqE0XvfS9qw',
  authDomain: 'iwamad-chat-6969c.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-6969c-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-6969c',
  storageBucket: 'iwamad-chat-6969c.firebasestorage.app',
  messagingSenderId: '166127463130',
  appId: '1:166127463130:web:f4e415a9bba56a00d553e3',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });