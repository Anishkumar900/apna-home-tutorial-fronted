import React from 'react'
import Header from '../barComponent/Header'
import Footer from '../barComponent/Footer'
import TutorTital from './TutorTital'
import StudentQuery from '../student/StudentQuery'

export default function Tutor() {
  return (
    <div>
        <Header/>
        <TutorTital/>
        <StudentQuery/>
        <Footer/>
    </div>
  )
}
