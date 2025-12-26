import React from 'react'
import Header from '../barComponent/Header'
import Footer from '../barComponent/Footer'
import HomeCart from './HomeCart'
import HomeEnquiry from './HomeEnquiry'
import HomeEnquiryQuestion from './HomeEnquiryQuestion'

export default function Home() {
  return (
    <div className=""> 
        <Header/>
        <HomeCart/>
        <HomeEnquiry/>
        <HomeEnquiryQuestion/>
        <Footer/>
    </div>
  )
}
