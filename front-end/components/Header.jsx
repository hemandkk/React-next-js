import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {Button} from '@/components/ui/button'
import { Cookie, Refrigerator,Sparkles  } from "lucide-react";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  /* UserButton, */ } from '@clerk/nextjs'
import UserDropdown from '@/components/UserDropdown'

import {checkUser} from '../lib/checkUser'
import PricingModal from './PricingModal'
import HowToCookModal from './HowToCookModal'
import { Badge } from "./ui/badge";
const Header = async()=>{
    const user =await checkUser()
    return <header className='fixed w-full border-b border-stone-200 bg-stone-50/80 backdrop-blur-md z-50 supports-brackdrop-filter:bg-stone-50/60'> {/* Show the sign-in and sign-up buttons when the user is signed out */}
              
              <nav className='container mx-auto px-4 h-16 flex items-center justify-between'>
                
                <Link href={user ? '/dashboard':'/'}>
                  <Image src='/orange-logo.png' alt='AI Recipe Logo' width={60} height={60} className='w-16'/>
                </Link>
                 {/* Navigation Links */}
                <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-stone-600">
                  <Link
                    href="/recipes"
                    className="hover:text-orange-600 transition-colors flex gap-1.5 items-center"
                  >
                    <Cookie className="w-4 h-4" />
                    My Recipes
                  </Link>
                  <Link
                    href="/pantry"
                    className="hover:text-orange-600 transition-colors flex gap-1.5 items-center"
                  >
                    <Refrigerator className="w-4 h-4" />
                    My Pantry
                  </Link>
                </div>
                <div className="flex items-center space-x-4">
               
                  {/* How to cook */}
                  <HowToCookModal /> 
                  <SignedIn >
                  {user && <PricingModal  subscriptionTier={user.subscriptionTier}>
                      <Badge
                    variant="outline"
                    className={`flex h-8 px-3 gap-1.5 rounded-full text-xs font-semibold transition-all ${
                      user.subscriptionTier === "pro"
                        ? "bg-linear-to-r from-orange-600 to-amber-500 text-white border-none shadow-sm"
                        : "bg-stone-200/50 text-stone-600 border-stone-200 cursor-pointer hover:bg-stone-300/50 hover:border-stone-300"
                    }`}
                  > <Sparkles
                      className={`h-3 w-3 ${
                        user.subscriptionTier === "pro"
                          ? "text-white fill-white/20"
                          : "text-stone-500"
                      }`}
                    /><span>
                      {user.subscriptionTier === "pro" ? "Pro Chef" : "Free Plan"}
                    </span></Badge>
                    </PricingModal> }

                    
                        <UserDropdown />
                </SignedIn>
                    <SignedOut>
                <SignInButton  mode="modal">
                    <Button className='text-stone-600 hover:text-orange-500 hover:bg-black-50 font-medium cursor-pointer' variant="ghost">Sign In</Button>
                </SignInButton >
                <SignUpButton mode="modal">
                   <Button className='rounded-full px-6' variant="primary">Sign Up</Button>

                  {/* <button className="bg-[#6c47ff] text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                    Sign Up
                  </button> */}
                </SignUpButton>
              </SignedOut>
              {/* Show the user button when the user is signed in */}
              
                </div>
            </nav>
          </header>
}
export default Header