import React from "react";
import style from "../Home/Home.module.css";
import Home from "./../Home/Home";
export default function About() {
  return (
    <div className={`${style.Home} text-center text-white mt-5`}>
      <h1 className="text-uppercase fw-bolder pb-1">about component</h1>

      <i className="fa-solid fa-star py-3"></i>
      <div className="container pb-5 pt-1">
        <div className="row">
          <div className="col-md-6">
            <h6>
              Freelancer is a free bootstrap theme created by Route. The
              download includes the complete source files including HTML, CSS,
              and JavaScript as well as optional SASS stylesheets for easy
              customization.
            </h6>
          </div>
          <div className="col-md-6">
            <h6>
              Freelancer is a free bootstrap theme created by Route. The
              download includes the complete source files including HTML, CSS,
              and JavaScript as well as optional SASS stylesheets for easy
              customization.
            </h6>
          </div>
        </div>
      </div>
    </div>
  );
}
