import "./App.css";
import About from "./Components/About/About";
import Home from "./Components/Home/Home"; // ✅ لازم الاستيراد
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MasterLayout from "./Components/MasterLayout/MasterLayout";
import Skills from "./Components/Skills.jsx/Skills";
import Experience from './Components/Experience/Experience';
import Work from './Components/Work/Work';

function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <MasterLayout />, // ✅ يحتوي على الـ Navbar أو أي عناصر ثابتة
      children: [
        { index: true, element: <Home /> }, // الصفحة الرئيسية
        { path: "about", element: <About /> }, 
        {path : 'Skills' ,element:<Skills/>},// صفحة About
        {path:'Experience', element:<Experience/>},
        {path: 'Work', element:<Work/>},

      ],
    },
  ]);

  return <RouterProvider router={routes} />;
}

export default App;
