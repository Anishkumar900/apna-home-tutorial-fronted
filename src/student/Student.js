import React from 'react'
import Header from '../barComponent/Header'
import Footer from '../barComponent/Footer'
import StudentTitle from './StudentTitle'
import StudentQuery from './StudentQuery'

export default function Student() {
  return (
    <div>
        <Header/>
        <StudentTitle/>
        <StudentQuery/>
        <Footer/>
    </div>
  )
}
