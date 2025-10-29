import React from 'react';
import './Experience.css'; 

const workExperiences = [
  { 
    title: "Front End Developer", 
    company: "", 
    period: "2024-2025", 
    description: "Tolerably earnestly middleton extremely distrusts...", 
    iconClass: "bg-primary" 
  },
  { 
    title: "Front End Developer", 
    company: "Company", 
    period: "2025", 
    description: "Even the all-powerful Pointing has no control...", 
    iconClass: "bg-danger"
  },
  { 
    title: "System Analyst", 
    company: "", 
    period: "2017-2018", 
    description: "Description text for System Analyst...", 
    iconClass: "bg-warning"
  },
];

const TimelineItem = ({ data }) => (
  <div className="timeline-item">
  
    <div className={`timeline-badge ${data.iconClass}`}>📝</div> 
    
    <div className="timeline-content card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title">
          {data.title}
          <span className="text-muted float-end">{data.period}</span>
        </h5>
        {data.company && <h6 className="card-subtitle mb-2 text-muted">{data.company}</h6>}
        <p className="card-text">{data.description}</p>
      </div>
    </div>
  </div>
);

const Timeline = () => {
  return (
    <div className="container py-5">
      <h2 className="text-center mb-5">WORK EXPERIENCE</h2>
      
      <div className="timeline"> 
        {workExperiences.map((item, index) => (
          <TimelineItem key={index} data={item} />
        ))}
      </div>
    </div>
  );
};

export default Timeline;