import { createBrowserRouter, Navigate } from 'react-router';
import Login from './features/auth/pages/Login';
import Register from './features/auth/pages/Register';
import Protected from './features/auth/components/Protected';
import Home from './features/interview/pages/Home';
import Interview from './features/interview/pages/Interview';
import InterviewLoading from './features/interview/pages/InterviewLoading';

export const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { path: '/', element: <Protected><Home /></Protected> },
  { path: '/interview-loading', element: <Protected><InterviewLoading /></Protected> },
  { path: '/interview-report/:interviewId', element: <Protected><Interview /></Protected> },
  { path: '*', element: <Navigate replace to="/" /> },
]);
