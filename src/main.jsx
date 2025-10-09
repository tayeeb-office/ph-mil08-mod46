import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Pages/Root.jsx';
import PageNotFound from '../../draft/src/Pages/PageNotFound.jsx';
import Home from './Pages/Home.jsx';
import AllAppsPage from './Pages/AllAppsPage.jsx';
import Loading from './Components/Loading.jsx';
import AppDetails from './Components/AppDetails.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element:<Root></Root>,
    errorElement:<PageNotFound></PageNotFound>,
    children:
    [
      {
        index: true,
        path: "/",
        loader:() => fetch('TrandingData.json'),
        element: <Home></Home>
      },
      {
        path: "/allapps",
        loader:() => fetch('AllData.json'),
        element: <AllAppsPage></AllAppsPage>
      },
      {
        path: '/appdetails/:id',
        loader:() => fetch('AllData.json'),
        element: <AppDetails></AppDetails>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
