import ForgetPassword from "./auth/ForgetPassword";
import Login from "./auth/Login";
import Registration from "./auth/Registration";
import FloatingButtons from "./floatingButtons/FloatingButtons";
import Home from "./homeComponent/Home";
import { Route, Routes } from 'react-router-dom'
import OurProgram from "./ourProgram/OurProgram";
import Student from "./student/Student";
import Tutor from "./tutor/Tutor";
import ContactUs from "./contactUs/ContactUs";
import ProfileComponent from "./profile/ProfileComponent";
import AdminRegistration from "./admin/auth/AdminRegistration";
import AdminLogin from "./admin/auth/AdminLogin";
import AdminForgrtPassword from "./admin/auth/AdminForgrtPassword";
import AdminHome from "./admin/adminHome/AdminHome";

function App() {
  return (
    <div>
      <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/auth/registration" element={<Registration/>}/>
      <Route path="/auth/login" element={<Login/>}/>
      <Route path="/auth/forget-password" element={<ForgetPassword/>}/>
      <Route path="/our-program" element={<OurProgram/>}/>
      <Route path="/student" element={<Student/>} />
      <Route path="/tutor" element={<Tutor/>}/>
      <Route path="/contact-us" element={<ContactUs/>} />
      <Route path="/profile" element={<ProfileComponent/>}/>
      <Route path="/admin/registration" element={<AdminRegistration/>}/>
      <Route path="/admin" element={<AdminLogin/>}/>
      <Route path="/admin/forget-password" element={<AdminForgrtPassword/>}/>
      <Route path="/admin/home" element={<AdminHome/>}/>
      {/* <Route path="*" element={<Home/>} /> */}
      </Routes>
      <FloatingButtons/>
    </div>
  );
}

export default App;
