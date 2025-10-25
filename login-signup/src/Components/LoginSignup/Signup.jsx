import React from 'react'
import './Signup.css'
import logo from '../Assets/logo.jpg'
import { IoMdPerson } from "react-icons/io";
import { MdOutlineMail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import { Link } from "react-router-dom";




const Signup = () => {
    return (
        <div className="container">
            <div className='page'>
                <div className="header"> 
                    {/* <div className="logo"><img src={logo} alt=""></img></div> */}
                    <div className="create_account">Create your account</div>
                    <div className="have_account">Already have an account? <Link to="/login"><span>Login</span></Link></div>
                </div>
                <div className="inputs">
                    <div className="input">
                        {/* <MdOutlineMail className="icons"/> */}
                        <input className="email" type="email" placeholder='Email address'/>
                    </div>
                    <div className="input">
                        {/* <RiLockPasswordLine className="icons"/> */}
                        <input className="name" type="text" placeholder='Name'/>
                    </div>
                    <div className="input">
                        {/* <RiLockPasswordLine className="icons"/> */}
                        <input className="pass" type="password" placeholder='Password'/>
                    </div>
                    <div className="input">
                        <select className="role" id="role" name="role">
                            <option value="" disabled selected hidden>Select Role</option>
                            <option value="student">student</option>
                            <option vlaue="professor">professor</option>
                        </select>
                    </div>
                    <div className="signupButton">Sign Up</div>
                </div>
            </div>
        </div>
    );
}

export default Signup