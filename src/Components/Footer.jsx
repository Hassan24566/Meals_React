import React from 'react'
import Logo from'../assets/logo-BfNap0Pe.png'
export default function Footer() {

return <main className='bg-white '>
    <div className=''>
        <div className='flex justify-between ps-10 pe-10'>
        <div className='flex'>
            <img src={Logo} className='w-15 object-contain'/>
            <p className='text-2xl font-bold cursive p-6 ps-0'>Recipe</p>
        </div>
        <p className='text-blue-600 text-2xl font-bold cursive p-6'>Route</p>
    </div>
        <hr class="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8 pb-8"></hr>
        <p className='text-center text-gray-500 pb-8'>© 2025 Nagy Osama™. All Rights Reserved.</p>
    </div>
</main>
}
