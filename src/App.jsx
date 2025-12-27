import React from 'react'
import HomePage from './Pages/HomePage';
import DetailsPage from './Pages/DetailsPage';
import Layout from './Layout/Layout';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const routers = createBrowserRouter([
    {path:'',element:<Layout/>,children:[
        {index:true,element:<HomePage/>},
        {path:'/meal/:id',element:<DetailsPage />},
    ]}
])

export default function App() {
    return<>
    <RouterProvider router={routers}></RouterProvider>
</>
}