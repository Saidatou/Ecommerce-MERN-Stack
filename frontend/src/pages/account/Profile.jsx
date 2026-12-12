import React from 'react'
import Layout from '../../components/layouts/Layout'
import { Link } from 'react-router-dom'
import { IoIosArrowForward } from "react-icons/io";
import Sidebar from './Sidebar';
import PersonalInfo from './PersonalInfo';
import BillingInfo from './BillingInfo';


const Profile = () => {
  return (
    <Layout>
        {/* Breadcrumb */}
        <div className="max-w-360 lg:px-8 px-5 mx-auto py-5 ">
          <div className='flex gap-x-1 items-center text-sm'>
            <Link to={'/'}>Account</Link>
            <IoIosArrowForward />
            <Link className='font-bold'>Profile</Link>
          </div>
        </div>
          {/* Title */}
        <div className="max-w-360 lg:px-8 mx-auto px-5 ">
          <div className='flex text-4xl text-green-400'>
            Profile
          </div>
        </div>
          {/* Main Part */}
        <div className="max-w-360 lg:px-8 mx-auto px-5 pt-5 pb-10">
          <div className="grid grid-cols-12 gap-5">
            {/* Sidebar */}
              <Sidebar/>
            {/* Form Area */}
            <div className='lg:col-span-9 col-span-12 '>
              <PersonalInfo/>

              <BillingInfo/>
              
            </div>
          </div>
        </div>
    </Layout>
  )
}

export default Profile