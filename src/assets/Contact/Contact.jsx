import React from "react";

export default function Contact() {
  return (
    <div>
      <div className="mt-5 text-center ">
        <h1 className="pt-4 text-uppercase fw-bold">conatct section</h1>
        <i className="fa-solid fa-star py-3 "></i>
      </div>
      <div className="container py-4">
        <div class="input-group">
          <input
            type="text"
            class="form-control"
            placeholder="UserName"
            aria-label="Username"
            aria-describedby="visible-addon"
          />
          <input
            type="text"
            class="form-control d-none"
            placeholder="Hidden input"
            aria-label="Hidden input"
            aria-describedby="visible-addon"
          />
        </div>
        <div class="input-group py-3">
          <input
            type="number"
            class="form-control"
            placeholder="UserAge"
            aria-label="UserAge"
            aria-describedby="visible-addon"
          />
          <input
            type="number"
            class="form-control d-none"
            placeholder="Hidden input"
            aria-label="Hidden input"
            aria-describedby="visible-addon"
          />
        </div>
        <div class="mb-3">
          <input
            type="email"
            class="form-control"
            id="exampleFormControlInput1"
            placeholder="UserEmail"
          />
        </div>
    
<input type="password" id="inputPassword5"placeholder="UserPassword" class="form-control" aria-describedby="passwordHelpBlock"/>
<button type="button" class="btn btn-outline-info mt-3">  send message  </button>
      </div>
      
    </div>
  );
}
