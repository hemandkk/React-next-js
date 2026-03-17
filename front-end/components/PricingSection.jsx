import React from 'react'
import { PricingTable } from '@clerk/nextjs';

const PricingSection = () => {
  return (
    <div className='max-w-4xl'>
        <div className="mb-16">
            <h2 className='text-4xl md:text-6xl font-bold mb-4'>Simple Princing</h2>
            <p className='text-xl text-stone-600 font-light'>sdfd</p>
        </div>

        <div className="mx-auto"> 
            <PricingTable checkoutProps={
          {
            appearance:{
            elements:{drawerRoot:{
              zIndex:1000
            }}
          }
        }
        } /></div>
    </div>
  )
}

export default PricingSection