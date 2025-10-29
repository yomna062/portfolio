import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import img1 from "../../assets/img1 (1).png";
import img2 from "../../assets/img1 (4).png";
import img3 from "../../assets/img5.png";
import img4 from "../../assets/img4.png";

export default function Work() {
  return (

    
    <div className="container py-5">
               <h6 className="text-secondary mb-2">My work</h6>
        <h4 className="mb-4 fw-semibold">RECENT WORK</h4>

      {/* Tabs Navigation */}
      <nav>
        <div className="nav nav-tabs " id="nav-tab" role="tablist">
          <button
            className="nav-link active"
            id="nav-home-tab"
            data-bs-toggle="tab"
            data-bs-target="#nav-home"
            type="button"
            role="tab"
            aria-controls="nav-home"
            aria-selected="true"
          >
            Home
          </button>
          <button
            className="nav-link"
            id="nav-profile-tab"
            data-bs-toggle="tab"
            data-bs-target="#nav-profile"
            type="button"
            role="tab"
            aria-controls="nav-profile"
            aria-selected="false"
          >
            Profile
          </button>
          <button
            className="nav-link"
            id="nav-contact-tab"
            data-bs-toggle="tab"
            data-bs-target="#nav-contact"
            type="button"
            role="tab"
            aria-controls="nav-contact"
            aria-selected="false"
          >
            Contact
          </button>

        </div>
      </nav>

      {/* Tabs Content */}
      <div className="tab-content mt-4" id="nav-tabContent">
        {/* Tab 1 - Home */}
        <div
          className="tab-pane fade show active"
          id="nav-home"
          role="tabpanel"
          aria-labelledby="nav-home-tab"
          tabIndex="0"
        >
          <div className="container text-center">
            <div className="row g-4">
              <div className="col-md-6">
                <img src={img1} alt="Work 1" className="img-fluid rounded shadow-sm" />
              </div>
              <div className="col-md-6">
                <img src={img2} alt="Work 2" className="img-fluid rounded shadow-sm" />
              </div>
              <div className="col-md-6">
                <img src={img3} alt="Work 3" className="img-fluid rounded shadow-sm" />
              </div>
              <div className="col-md-6">
                <img src={img4} alt="Work 4" className="img-fluid rounded shadow-sm" />
              </div>
            </div>
          </div>
        </div>

        {/* Tab 2 - Profile */}
        <div
          className="tab-pane fade"
          id="nav-profile"
          role="tabpanel"
          aria-labelledby="nav-profile-tab"
          tabIndex="0"
        >
          <div className="container text-center">
            <div className="row g-4">
              <div className="col-md-6">
                <img src={img1} alt="Work 1" className="img-fluid rounded shadow-sm" />
              </div>
              <div className="col-md-6">
                <img src={img2} alt="Work 2" className="img-fluid rounded shadow-sm" />
              </div>
              <div className="col-md-6">
                <img src={img3} alt="Work 3" className="img-fluid rounded shadow-sm" />
              </div>
              <div className="col-md-6">
                <img src={img4} alt="Work 4" className="img-fluid rounded shadow-sm" />
              </div>
            </div>
          </div>
        </div>

        {/* Tab 3 - Contact */}
        <div
          className="tab-pane fade"
          id="nav-contact"
          role="tabpanel"
          aria-labelledby="nav-contact-tab"
          tabIndex="0"
        >
          <div className="container text-center">
            <div className="row g-4">
              <div className="col-md-6">
                <img src={img1} alt="Work 1" className="img-fluid rounded shadow-sm" />
              </div>
              <div className="col-md-6">
                <img src={img2} alt="Work 2" className="img-fluid rounded shadow-sm" />
              </div>
              <div className="col-md-6">
                <img src={img3} alt="Work 3" className="img-fluid rounded shadow-sm" />
              </div>
              <div className="col-md-6">
                <img src={img4} alt="Work 4" className="img-fluid rounded shadow-sm" />
              </div>
            </div>
          </div>
        </div>


      </div>
    </div>
  );
}
