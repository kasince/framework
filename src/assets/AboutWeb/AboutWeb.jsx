import React from 'react'
import style from "./AboutWeb.module.css"
export default function AboutWeb() {
  return (
    <div className={`${style.web} web p-5`}>
      <div className="container">
        <div className="row text-center text-white">
            <div className="col-md-4">
<h3>LOCATION</h3>
<h4>2215 John Daniel Drive</h4>
<h6>Clark, MO 65243</h6>
            </div>
            <div className="col-md-4">
<h3>AROUND THE WEB</h3>
<i className="fa-brands fa-facebook   fa-2x rounded-circle mx-1 "></i>
<i className="fa-brands fa-twitter fa-2x rounded-circle mx-1"></i>
<i className="fa-brands fa-linkedin-in fa-2x rounded-circle mx-1"></i>
<i className="fa-solid fa-globe fa-2x rounded-circle mx-1"></i>
            </div>
            <div className="col-md-4">
<h3>ABOUT FREELANCER</h3>

<h6>Freelance is a free to use, licensed Bootstrap theme created by Route</h6>
            </div>
        </div>
      </div>
    </div>
  )
}
