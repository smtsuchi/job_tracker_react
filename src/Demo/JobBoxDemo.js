import React from 'react';
import '../css/Job.css';
import { Link } from 'react-router-dom';

const JobBoxDemo = ({job}) => {
  return (
    <Link to={`/demo/jobs/${job.id}`} className='job-box glass' >
        <div className='job-box-background' style={{backgroundColor:job.color}} />
        <h1>{job.jobTitle}</h1>
        <h3>{job.company}</h3>
    </Link>
  )
};
export default JobBoxDemo;
