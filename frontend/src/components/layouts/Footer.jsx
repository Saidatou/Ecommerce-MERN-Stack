import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div className="max-w-360 mx-auto  lg:px-8 px-5">
      <div className="grid grid-cols-1 lg:grid-cols-3 bg-green-300 rounded-lg p-10 gap-y-5">
          <div className='lg:pr-20'>
            <Link>
                <span className='text-3xl text-white font-bold'>X</span>
                <span className='text-3xl text-slate-800 font-bold'>ECOMM</span>
            </Link>
            <p className='text-gray-800 mt-2'>Your destination for everyday fashion essentials</p>
          </div>
          <div className='flex flex-col '>
            <h2 className='text-xl font-bold mb-3'>Quik Links</h2>
            <Link className='hover:underline'>Login</Link>
            <Link className='hover:underline'>Register</Link>
          </div>
          <div className='flex flex-col '>
            <h2 className='text-xl font-bold mb-3'>Contact</h2>
            <Link className='hover:underline'>+999999999999</Link>
            <Link to={`mailto:dummy@examle.com`} className='hover:underline'>dummy@example.com</Link>
            <p>Dummy address 123 avenue</p>
          </div>
      </div>
      <div className='text-sm text-center py-3'>
        &copy; All Rights Reserved 2025
      </div>
    </div>
  )
}

export default Footer