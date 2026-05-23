import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router";
import Homepage from './components/pages/Homepage.jsx';
import Contact from './components/pages/Contact.jsx';
import Cart from './components/pages/Cart.jsx';

const router = createBrowserRouter([
  { path: "/", element: <Homepage /> },
  { path: "/contact", element: <Contact /> },
  { path: "/cart", element: <Cart /> },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <RouterProvider router={router}/>
  </StrictMode>,
)
