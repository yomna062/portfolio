import React from "react";

export default function Skills() {
  return (
    <>
      <div className="container-fluid px-4 py-5">
        <h6 className="text-secondary mb-2">Skills</h6>
        <h4 className="mb-4 fw-semibold">MY SKILLS</h4>

        {/* About Text */}
<p className="text-muted mb-3">
  <b>I'm Yomna Badr,</b> a passionate <b>Frontend Developer</b> from cairo, Egypt . 
  I enjoy crafting elegant and responsive web interfaces that balance functionality and visual appeal.  
  I specialize in building modern applications using <b>React.js</b> and <b>Bootstrap</b>, ensuring fast performance, accessibility, and a seamless user experience.
</p>

<p className="text-muted">
  I'm constantly learning and exploring new tools and technologies —  
  from advanced Bootstrap components and responsive grids to React hooks and animation libraries —  
  to deliver creative and user-friendly web experiences.
</p>

        {/* Progress Bars Section */}
        <div className="mt-5 row">
          <div className="col-md-6 mb-4">
            <label className="form-label fw-semibold">HTML / CSS</label>
            <div className="progress" style={{ height: "8px" }}>
              <div className="progress-bar bg-primary" role="progressbar" style={{ width: "95%" }}></div>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <label className="form-label fw-semibold">JavaScript</label>
            <div className="progress" style={{ height: "8px" }}>
              <div className="progress-bar bg-warning" role="progressbar" style={{ width: "85%" }}></div>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <label className="form-label fw-semibold text-danger">React.js</label>
            <div className="progress" style={{ height: "8px" }}>
              <div className="progress-bar bg-success" role="progressbar" style={{ width: "80%" }}></div>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <label className="form-label fw-semibold">Tailwind CSS</label>
            <div className="progress" style={{ height: "8px" }}>
              <div className="progress-bar bg-purple" role="progressbar" style={{ width: "90%", backgroundColor: "#6f42c1" }}></div>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <label className="form-label fw-semibold">Git / GitHub</label>
            <div className="progress" style={{ height: "8px" }}>
              <div className="progress-bar bg-pink" role="progressbar" style={{ width: "88%", backgroundColor: "#d63384" }}></div>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <label className="form-label fw-semibold">UI / UX Design</label>
            <div className="progress" style={{ height: "8px" }}>
              <div className="progress-bar bg-danger" role="progressbar" style={{ width: "70%" }}></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
