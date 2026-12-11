import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: 'AIzaSyAvvra1wY1RBYviKUlvexm43h48f-mQvn0',
  authDomain: 'zynora-05.firebaseapp.com',
  projectId: 'zynora-05',
  storageBucket: 'zynora-05.firebasestorage.app',
  messagingSenderId: '953472784509',
  appId: '1:953472784509:web:ce0ce8d66eb1390d837914',
};

export const firebaseApp = initializeApp(firebaseConfig);