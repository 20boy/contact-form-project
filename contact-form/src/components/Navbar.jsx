import '../app.css'
import "bootstrap/dist/css/bootstrap.min.css"

import { ArrowBarDown, ArrowDownCircleFill, MenuUp } from 'react-bootstrap-icons'

import Button from 'react-bootstrap/Button'
import Container from 'react-bootstrap/Container'
import Dropdown  from 'react-bootstrap/Dropdown'
import Nav from 'react-bootstrap/Nav'
import NavBar from 'react-bootstrap/Navbar'
import NavDropdown from 'react-bootstrap/NavDropdown'
import { NavLink } from "react-router-dom";

export const Navbar = () => {
  return (
          <NavBar className='bg-warning' expand="lg"> 
          <NavBar.Toggle aria-controls="basic-navbar-nav"/>
          <NavBar.Collapse id='basic-navbar-nav' >
          <Nav className='navlist'>
            <NavLink className="font-bold text-white text-4xl 
           p-2 no-underline" href="#"> Home
          </NavLink>
          <NavLink href="#" to="/find" className=' p-2 text-white mx-2 no-underline'>Find</NavLink>
           <NavLink href="#" to="/community" className='p-2 text-white mx-2 no-underline'>Community</NavLink>
           <NavLink href="#" className='p-2 text-white mx-2 no-underline'>Contribute</NavLink>
            </Nav>
           </NavBar.Collapse>
        </NavBar>
  );
};
