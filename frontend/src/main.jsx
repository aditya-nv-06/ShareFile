import { createRoot } from 'react-dom/client'
import { BrowserRouter,Routes,Route } from "react-router";
import { UserProvider } from './UserProvider'
import Login from './components/Login.jsx';
import App from './App.jsx'
import Register from './components/Register.jsx';
import Post from './components/Post.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx';

createRoot(document.getElementById('root')).render(
  <UserProvider>
  <BrowserRouter>
    <Routes>
        <Route path="/" element={<ProtectedRoute><App/></ProtectedRoute>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/post" element={<ProtectedRoute><Post/></ProtectedRoute>}/>
    </Routes>
  </BrowserRouter>
  </UserProvider>
)
