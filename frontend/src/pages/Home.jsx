import React from 'react'
import Hero from '../components/Hero'
import FeaturedProducts from '../components/FeaturedProducts'
import LatestProducts from '../components/LatestProducts'
import Layout from '../components/layouts/Layout'


function Home() {
  return (
    <>
        <Layout>
           <Hero/>
            <FeaturedProducts/>
            <LatestProducts/> 
        </Layout>
            
        
    </>
  )
}

export default Home