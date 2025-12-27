import React from 'react'
import SideNav from '../Components/SideNav';
import { Outlet } from 'react-router-dom';
import Footer from '../Components/Footer';

export default function layout() {

return <main className='flex'>
    
    <SideNav/>
    <Outlet/>
</main>
}
