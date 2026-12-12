import React from 'react'

const PersonalInfo = () => {
  return (
    <>
        <div className='shadow-lg rounded-md mb-10'>
        <h2 className='bg-gray-100 px-5 py-3 rounded-t-md text-lg font-semibold mb-3'>Personal Information</h2>
        <form className='space-y-4 py-3 px-5'>
            <div className='flex flex-col '>
            <label htmlFor="" className=' mb-2'>Name</label>
            <input 
                type="text"
                placeholder='Enter Name'
                className='px-3 py-2 border border-gray-200 shadow rounded-md'
            />
            </div>
            <div className='flex flex-col'>
            <label htmlFor="" className=' mb-2'>Email</label>
            <input 
                type="text"
                placeholder='Enter Email'
                className='px-3 py-2 border border-gray-200 shadow rounded-md'
            />
            </div>
            <div className='flex flex-col'>
            <label htmlFor="" className=' mb-2'>Phone </label>
            <input 
                type="text"
                placeholder='Enter Phone N°'
                className='px-3 py-2 border border-gray-200 shadow rounded-md'
            />
            </div>

            <div className='pt-2 pb-3'>
            <button className="bg-green-400 px-5 py-3 text-md text-center rounded-md text-gray-800
            hover:bg-gray-900 hover:text-white">
                Update
            </button>
            </div>

        </form>
        </div>
    </>
  )
}

export default PersonalInfo