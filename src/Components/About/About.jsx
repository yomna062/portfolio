    import React from 'react';

    export default function About() {
    return (
        <div className="container-fluid px-4 py-5">
        <h6 className="text-secondary mb-2">About Us</h6>
        <h4 className="mb-4 fw-semibold">WHO AM I?</h4>

        {/* About Text */}
        <p className="text-muted mb-3">
            <b>I'm Yomna Badr,</b> a Frontend Developer from Yemen 🇾🇪.  
            I love creating websites that combine beauty and simplicity, focusing on smooth user experiences and modern design.  
            I work mainly with <b>React.js</b> and <b>Tailwind CSS</b> to build clean, responsive, and dynamic interfaces.
        </p>

        <p className="text-muted">
            I'm always learning, exploring new technologies, and striving to create web experiences that leave a lasting impression. 
        </p>

        {/* Cards Section */}
        <div className="row mt-5 text-center">
            {/* Card 1 */}
            <div className="col-md-3 mb-4">
            <div className="card shadow-sm h-100 border-0 border-bottom border-primary hover-card" style={{ borderBottomWidth: '6px', minHeight: '300px' }}>
                <div className="card-body">
                <i className="fa-solid fa-lightbulb fa-2x text-primary mb-3"></i>
                <h6 className="fw-bold">Creative Ideas</h6>
                </div>
            </div>
            </div>

            {/* Card 2 */}
            <div className="col-md-3 mb-4">
            <div className="card shadow-sm h-100 border-0 border-bottom border-danger hover-card" style={{ borderBottomWidth: '6px', minHeight: '200px' }}>
                <div className="card-body">
                <i className="fa-solid fa-earth-americas fa-2x text-danger mb-3"></i>
                <h6 className="fw-bold">Global Vision</h6>
                </div>
            </div>
            </div>

            {/* Card 3 */}
            <div className="col-md-3 mb-4">
            <div className="card shadow-sm h-100 border-0 border-bottom border-warning hover-card" style={{ borderBottomWidth: '6px', minHeight: '200px' }}>
                <div className="card-body">
                <i className="fa-solid fa-database fa-2x text-warning mb-3"></i>
                <h6 className="fw-bold">Data Driven</h6>
                </div>
            </div>
            </div>

            {/* Card 4 */}
            <div className="col-md-3 mb-4">
            <div className="card shadow-sm h-100 border-0 border-bottom border-success hover-card" style={{ borderBottomWidth: '6px', minHeight: '200px' }}>
                <div className="card-body">
                <i className="fa-solid fa-code fa-2x text-success mb-3"></i>
                <h6 className="fw-bold">Clean Code</h6>
                </div>
            </div>
            </div>
        </div>
        </div>
    );
    }
