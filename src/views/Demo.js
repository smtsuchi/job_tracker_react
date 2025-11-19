import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom';
import AddJobDemo from '../Demo/AddJobDemo'
import JobDetailsDemo from '../Demo/JobDetailsDemo';
import NavbarDemo from '../Demo/NavbarDemo'
import TrackerDemo from '../Demo/TrackerDemo'

export default function Demo() {
    const [columnMap, setColumnMap] = useState({
        wishlist: [
            { id: "808", jobTitle: "Software Developer", company: "Apple", location: "Remote", notes: "", description: "", descriptionPreview: "", appliedOn: null, followUp: null, excitement: 0, keywords: "", additionalDetails: "", imgUrl: "", color: "#e91e63", rank: "0" },
            { id: "809", jobTitle: "Instructor", company: "Coding Summit", location: "Remote", notes: "", description: "", descriptionPreview: "", appliedOn: null, followUp: null, excitement: 0, keywords: "", additionalDetails: "", imgUrl: "", color: "#00bcd4", rank: "1" },
        ],
        applied: [
            { id: "810", jobTitle: "Frontend Developer", company: "Spotify", location: "Remote", notes: "", description: "", descriptionPreview: "", appliedOn: null, followUp: null, excitement: 0, keywords: "", additionalDetails: "", imgUrl: "", color: "#4caf50", rank: "0" },
            { id: "812", jobTitle: "Software Engineer 1", company: "Meta", location: "Remote", notes: "", description: "", descriptionPreview: "", appliedOn: null, followUp: null, excitement: 0, keywords: "", additionalDetails: "", imgUrl: "", color: "#ffc107", rank: "1" },
            { id: "811", jobTitle: "UX / UI Designer", company: "True Car", location: "Remote", notes: "", description: "", descriptionPreview: "", appliedOn: null, followUp: null, excitement: 0, keywords: "", additionalDetails: "", imgUrl: "", color: "#673ab7", rank: "2" },
            { id: "813", jobTitle: "Software Engineer 1", company: "Amazon", location: "Remote", notes: "", description: "", descriptionPreview: "", appliedOn: null, followUp: null, excitement: 0, keywords: "", additionalDetails: "", imgUrl: "", color: "#2196f3", rank: "3" },
        ],
        interviewing: [
            { id: "814", jobTitle: "Backend Developer", company: "Uber", location: "Remote", notes: "", description: "", descriptionPreview: "", appliedOn: null, followUp: null, excitement: 0, keywords: "", additionalDetails: "", imgUrl: "", color: "#795548", rank: "0" },
        ],
        offer: [
            { id: "815", jobTitle: "Software Engineer", company: "HP", location: "Remote", notes: "", description: "", descriptionPreview: "", appliedOn: null, followUp: null, excitement: 0, keywords: "", additionalDetails: "", imgUrl: "", color: "#009688", rank: "0" },
        ]
    });
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div>
            <NavbarDemo isOpen={isOpen} setIsOpen={setIsOpen} />
            {isOpen ? <AddJobDemo columnMap={columnMap} isOpen={isOpen} setIsOpen={setIsOpen} setColumnMap={setColumnMap} /> : null}
            <Routes>
                <Route path='' element={<TrackerDemo columnMap={columnMap} setColumnMap={setColumnMap} />} />
                <Route path='/jobs/:jobId' element={<JobDetailsDemo columnMap={columnMap} setColumnMap={setColumnMap} />} />
            </Routes>
        </div>
    )
}
