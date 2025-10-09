import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from './Pages/Root.jsx';
import PageNotFound from '../src/Pages/PageNotFound.jsx';
import Home from './Pages/Home.jsx';
import AllAppsPage from './Pages/AllAppsPage.jsx';
import AppDetails from './Components/AppDetails.jsx';
import AppDetailsPage from './Pages/AppDetailsPage.jsx';
import InstalledAppsPage from './Pages/InstalledAppsPage.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element:<Root></Root>,
    errorElement:<PageNotFound></PageNotFound>,
    children:
    [
      {
        index: true,
        loader:() => fetch('/TrandingData.json'),
        element: <Home></Home>
      },
      {
        path: "/allapps",
        loader:() => fetch('/AllData.json'),
        element: <AllAppsPage></AllAppsPage>
      },
      {
        path: '/details/:id',
        loader:() => fetch('/AllData.json'),
        element: <AppDetailsPage></AppDetailsPage>
      },
      {
        path: "/installedapps",
        loader:() => fetch('/AllData.json'),
        element: <InstalledAppsPage></InstalledAppsPage>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <Suspense>
    <RouterProvider router={router} fallbackElement={<span className="loading loading-spinner text-primary"></span>} />
  </Suspense>
)
