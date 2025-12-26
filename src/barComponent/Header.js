import React, { useContext, useEffect, useState, useRef } from 'react';
import { FaBars } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";
import { useNavigate, Link } from 'react-router-dom';
import { UserContext } from '../context/UseContextProvider';
import Loader from '../loader/Loader';
import { CgProfile } from "react-icons/cg";


export default function Header() {
  const { user, setUser } = useContext(UserContext); // assuming setUser exists
  const [changeBar, setChangeBar] = useState(true);
  const [loader, setLoader] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const navigate = useNavigate();
  const menuRef = useRef();

  const handleBar = () => setChangeBar(!changeBar);

  const goToRegistration = () => navigate("/auth/registration");
  const goToLogin = () => navigate("/auth/login");

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Simulate fetching user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 500));
        setLoader(false);
      } catch (error) {
        setLoader(false);
      }
    };
    if (!user) {
      fetchUser();
    } else {
      setLoader(false);
    }
  }, [user]);

  if (loader) return <Loader />;

  const handleLogout = () => {
    localStorage.removeItem("token"); // remove only token
    setUser(null);
    navigate("/");
  };

  return (
    <div className="sticky top-0 z-50">
      <div className=' bg-amber-100 lg:px-6 px-2 shadow-lg flex justify-between'>
        <Link to="/">
          <img src="/image/logo.png" alt='Apna Home Tutorial' width={60} height={60} />
        </Link>

        {/* Desktop Menu */}
        <ul className=' lg:gap-8 gap-4 my-auto font-sans font-semibold hidden md:flex'>
          <Link to="/"><li className='hover:underline cursor-pointer hover:text-black text-gray-500'>Home</li></Link>
          <Link to="/our-program"><li className='hover:underline cursor-pointer hover:text-black text-gray-600'>Our Programs</li></Link>
          <Link to="/student"><li className='hover:underline cursor-pointer hover:text-black text-gray-600'>Student/Parent</li></Link>
          <Link to="/tutor"><li className='hover:underline cursor-pointer hover:text-black text-gray-600'>Tutor</li></Link>
          <Link to="/contact-us"><li className='hover:underline cursor-pointer hover:text-black text-gray-600'>Contact Us</li></Link>
        </ul>

        {/* Right Side */}
        <div className='my-auto flex gap-4 font-sans'>
          {
            user &&
            <p className="px-3 py-1 bg-emerald-100 text-emerald-700 
   rounded-full text-sm font-semibold shadow-sm cursor-pointer"
   onClick={() => { navigate("/profile"); setShowProfileMenu(false); }}
   
    >
              {user.name}
            </p>
          }
          {user ? (
            <div className='relative hidden md:block' ref={menuRef}>

              <CgProfile
                size={36}
                className="cursor-pointer"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
              />
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg p-2 z-50">
                  <p className="px-3 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer"
                    onClick={() => { navigate("/profile"); setShowProfileMenu(false); }}>
                    Profile
                  </p>
                  <p className="px-3 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer"
                    onClick={handleLogout}>
                    Logout
                  </p>
                </div>
              )}
            </div>
          ) : (
            <>
              <button
                className="py-2 px-5 rounded-md bg-white text-black 
                  relative overflow-hidden group transition duration-500"
                onClick={goToLogin}>
                <span className="relative z-10 group-hover:text-white">Login</span>
                <span className="absolute inset-0 bg-black -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></span>
              </button>

              <button
                className="py-2 px-5 rounded-md bg-white text-black 
                  relative overflow-hidden group transition duration-500"
                onClick={goToRegistration}>
                <span className="relative z-10 group-hover:text-white">Sign Up</span>
                <span className="absolute inset-0 bg-black -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></span>
              </button>
            </>
          )}

          {/* Animated Bar / Cross for Mobile */}
          <div className='relative w-6 h-6 my-auto md:hidden block cursor-pointer' onClick={handleBar}>
            <FaBars size={24} className={`absolute top-0 left-0 transition-all duration-1000 ${changeBar ? 'opacity-100 rotate-0' : 'opacity-0 rotate-90'}`} />
            <RxCross1 size={24} className={`absolute top-0 left-0 transition-all duration-1000 ${changeBar ? 'opacity-0 -rotate-90' : 'opacity-100 rotate-0'}`} />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`bg-white font-sans md:hidden block font-semibold overflow-hidden transition-all duration-1000 ease-in-out ${changeBar ? "max-h-0 opacity-0" : "max-h-[600px] opacity-100"}`}>
        <ul>
          <Link to="/"><li className='p-2 pl-8 hover:bg-slate-300 flex shadow-md m-1 rounded-md'>Home</li></Link>
          {
            user && <Link to="/profile"><li className='p-2 pl-8 hover:bg-slate-300 flex shadow-md m-1 rounded-md'>Profile</li></Link>
          }
          <Link to="/our-program"><li className='p-2 pl-8 hover:bg-slate-300 flex shadow-md m-1 rounded-md'>Our Programs</li></Link>
          <Link to="/student"><li className='p-2 pl-8 hover:bg-slate-300 flex shadow-md m-1 rounded-md'>Student/Parent</li></Link>
          <Link to="/tutor"><li className='p-2 pl-8 hover:bg-slate-300 flex shadow-md m-1 rounded-md'>Tutor</li></Link>
          <Link to="/contact-us"><li className='p-2 pl-8 hover:bg-slate-300 flex shadow-md m-1 rounded-md'>Contact Us</li></Link>
          {
            user && <li className='p-2 pl-8 hover:bg-slate-300 flex shadow-md m-1 rounded-md cursor-pointer' onClick={handleLogout}>Logout</li>
          }

        </ul>
      </div>
    </div>
  );
}
