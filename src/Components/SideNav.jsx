import React, { useState } from 'react'
import Logo from'../assets/logo-BfNap0Pe.png'
import { Link } from 'react-router-dom';


export default function SideNav() {

    const [isOpen, setisOpen] = useState(false)

return <>
        <div className='w-64 h h-screen bg-[#F4F2EE] sm:bg-[#F9FAFB] fixed z-50 '>
            <svg onClick={()=>setisOpen(!isOpen)} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-18 block  pt-10 sm:hidden cursor-pointer">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>

        <div className={`fixed top-0 left-0 h-screen w-64 bg-[#F9FAFB] z-40 transform transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} sm:static sm:translate-x-0 sm:transition-none sm:block`}>
                <div>
                    <img src={Logo} className='w-full'/>
                </div>
                <div>
                    <ul className='py-8'>
                        <li className='flex px-6 py-2 bg-amber-500 w-58 ms-2 shadow-lg shadow-amber-600 rounded-2xl hover:shadow-none hover:scale-105 cursor-pointer transition-all text-white justify-start items-center font-bold text-xl cursive-font'><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M445.588 56l-.026 384.352c6.881 11.323 14 15.677 19.97 15.648 5.924-.028 12.967-4.434 19.714-15.418L466.82 244.27l-.215-2.391 1.475-1.906c21.174-27.169 28.573-74.108 22.533-113.81-3.02-19.852-9.342-37.82-18.195-50.522-7.424-10.652-16.28-17.447-26.828-19.641h-.002zm-372.375.004l-.016 67.127-12.56-.016V56.008H46.332l.002 67.11H33.756v-67.11h-14.57v103.228c-.001 11.417 6.23 17.748 16.04 21.662l4.06 1.622-.09 4.37c-2 84.57-3.977 169.139-5.962 253.708C40.074 451.79 47.1 456.028 52.95 456c5.85-.028 12.87-4.377 19.623-15.432-2.315-84.547-4.63-169.096-6.941-253.644l-.12-4.4 4.073-1.606c10.324-4.106 17.039-11.074 17.039-21.676V56.004h-13.41zM256 95A161 161 0 0 0 95 256a161 161 0 0 0 161 161 161 161 0 0 0 161-161A161 161 0 0 0 256 95z">
                            </path></svg><p className='ps-2'> <Link to={''}>Meals</Link></p></li> 
                        <li className='flex px-6 py-2 mt-5 border border-gray-400 rounded-2xl w-58 ms-2  hover:shadow-lg shadow-amber-100 hover:scale-105 cursor-pointer transition-all  justify-start items-center  text-xl cursive-font'><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M445.588 56l-.026 384.352c6.881 11.323 14 15.677 19.97 15.648 5.924-.028 12.967-4.434 19.714-15.418L466.82 244.27l-.215-2.391 1.475-1.906c21.174-27.169 28.573-74.108 22.533-113.81-3.02-19.852-9.342-37.82-18.195-50.522-7.424-10.652-16.28-17.447-26.828-19.641h-.002zm-372.375.004l-.016 67.127-12.56-.016V56.008H46.332l.002 67.11H33.756v-67.11h-14.57v103.228c-.001 11.417 6.23 17.748 16.04 21.662l4.06 1.622-.09 4.37c-2 84.57-3.977 169.139-5.962 253.708C40.074 451.79 47.1 456.028 52.95 456c5.85-.028 12.87-4.377 19.623-15.432-2.315-84.547-4.63-169.096-6.941-253.644l-.12-4.4 4.073-1.606c10.324-4.106 17.039-11.074 17.039-21.676V56.004h-13.41zM256 95A161 161 0 0 0 95 256a161 161 0 0 0 161 161 161 161 0 0 0 161-161A161 161 0 0 0 256 95z">
                            </path></svg><p className='ps-2'><Link to={''}>Ingredients</Link></p></li> 
                        <li className='flex px-6 py-2 mt-5 border border-gray-400 rounded-2xl w-58 ms-2  hover:shadow-lg shadow-amber-100 hover:scale-105 cursor-pointer transition-all  justify-start items-center  text-xl cursive-font'><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M445.588 56l-.026 384.352c6.881 11.323 14 15.677 19.97 15.648 5.924-.028 12.967-4.434 19.714-15.418L466.82 244.27l-.215-2.391 1.475-1.906c21.174-27.169 28.573-74.108 22.533-113.81-3.02-19.852-9.342-37.82-18.195-50.522-7.424-10.652-16.28-17.447-26.828-19.641h-.002zm-372.375.004l-.016 67.127-12.56-.016V56.008H46.332l.002 67.11H33.756v-67.11h-14.57v103.228c-.001 11.417 6.23 17.748 16.04 21.662l4.06 1.622-.09 4.37c-2 84.57-3.977 169.139-5.962 253.708C40.074 451.79 47.1 456.028 52.95 456c5.85-.028 12.87-4.377 19.623-15.432-2.315-84.547-4.63-169.096-6.941-253.644l-.12-4.4 4.073-1.606c10.324-4.106 17.039-11.074 17.039-21.676V56.004h-13.41zM256 95A161 161 0 0 0 95 256a161 161 0 0 0 161 161 161 161 0 0 0 161-161A161 161 0 0 0 256 95z">
                            </path></svg><p className='ps-2'><Link to={''}>Area</Link></p></li> 
                    </ul>
                </div>
            </div>
                {/* layer when i click on icon apper and when i click in anyware except sidenav  the side nav close  its comment for me*/}
                {isOpen && (<div onClick={() => setisOpen(false)}className="fixed inset-0 bg-black/40 z-30 "/>)}  
        </div>
</>
}
