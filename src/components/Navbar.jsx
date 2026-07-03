import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { routers } from '../routes/routes'

const Navbar = () => {
    // const navLinks = [
    //     {
    //         navName: 'Home',
    //         navPath: '/'
    //     }, 
    //     {
    //         navName: 'About Us',
    //         navPath: '/about-us'
    //     },
    //     {
    //         navName:'Services',
    //         navPath:'/services'
    //     },
    //     {
    //         navName:'Blog',
    //         navPath:'/blog'
    //     },
    //     {
    //         navName:'Contact Us',
    //         navePath:'/contact-us'
    //     }
    // ];

return (
    <nav className='flex justify-between items-center px-2 py-3 bg-black text-white'>
        <div className='flex items-center gap-2'>
            <h2 className='text-3xl font-bold text-blue-600'>A</h2>
            <Link to='/' className='text-xl font-bold'>Arcode</Link>
        </div>
        <ul>
            <li>
                {
                    // navLinks.map((navData,index)=>(
                    //     <NavLink
                    //         key={index}
                    //         to={navData?.navPath}
                    //         className={`mx-4 font-bold text-sm hover:text-blue-400 transition-colors cursor-pointer`}
                    //     >
                    //         {navData?.navName}
                    //     </NavLink>
                    // ))

                    routers.filter((router)=>router?.showInNavbar).map((router,index)=>(
                        <NavLink 
                        key={index} 
                        to={router?.path}
                        className={`mx-4 font-bold text-sm hover:text-blue-400 transition-colors cursor-pointer`}
                        >{router?.name}</NavLink>
                    ))
                }
            </li>


            {/* <Link to='/' className='font-bold text-sm hover:text-blue-400 transition-colors cursor-pointer'>Home</Link>
            <Link to='/about-us' className='font-bold text-sm hover:text-blue-400 transition-colors cursor-pointer'>About</Link>
            <Link to='/services' className='font-bold text-sm hover:text-blue-400 transition-colors cursor-pointer'>Services</Link>
            <Link to='/blog' className='font-bold text-sm hover:text-blue-400 transition-colors cursor-pointer'>Blog</Link>
            <Link to='/contact-us' className='font-bold text-sm hover:text-blue-400 transition-colors cursor-pointer'>Contact</Link> */}
        </ul>
        <div>
            <button type="button" className='bg-blue-600 text-white px-4 py-1 rounded-md'>Get Started</button>
        </div>
    </nav>
)
}

export default Navbar