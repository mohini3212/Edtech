import './index.css'
import './App.css';



import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppLayout } from './component/AppLayout';
import { Home } from './pages/Home';
import { Contact } from './pages/Contact';
import { About } from './about/About';
import { Course } from './courses/Course';




// import AppLayout from './components/layout/AppLayout';

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        {path: "/", element: <Home/>},
         {path: "/course", element: <Course/>},
       {path: "/contact", element: <Contact/>},
       {path: "/about", element: <About/>},
       
      ]
    },
  ])
  return <RouterProvider router={router} />;
}
export default App;




