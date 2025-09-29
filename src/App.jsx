import { useState } from 'react'

import Home from './assets/Home/Home.jsx'
import About from './assets/About/About.jsx'
import Portfolio from './assets/Portfolio/Portfolio.jsx'
import Contact from './assets/Contact/Contact.jsx'
import Navbar from './assets/Navbar/Navbar.jsx'
import Footer from './assets/Footer/Footer.jsx'
import AboutWeb from './assets/AboutWeb/AboutWeb.jsx'
import Layout from './assets/Layout/Layout.jsx'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

function App() {
const router=createBrowserRouter([
  
{
  path:'/',
  element: <Layout/>,
  children: [ 
    {
      path:'/',
      element:<Home/>

    } ,
    {

    path:'About',
  element: <About/>

},
{
  path:'Portfolio',
  element:<Portfolio/>
},
{
path:'Contact',
element:<Contact/>
},
{
  path:'Navbar',
  element:<Navbar/>
},
{
  path:'Footer',
  element:<Footer/>
},
{
  path:'AboutWeb',
  element:<AboutWeb/>
}
 ]
  
}


])

  return (
    <>

  <RouterProvider router={router}/>
    </>
  )
}

export default App
