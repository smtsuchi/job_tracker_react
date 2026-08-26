import { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import StarRating from '../components/StarRating';
import StatusBar from '../components/StatusBar';
import ColorPicker from '../components/ColorPicker';
import { convertDateToYYMMDD, convertYYYMMDDtoDate, convertToReadable } from '../times';
import { GrFormClose } from 'react-icons/gr';
import { BsCalendar2Check } from 'react-icons/bs';
import Misc from '../components/Misc';

const JobDetailsDemo = ({ columnMap, setColumnMap }) => {
    const { jobId } = useParams();

    const [jobTitle, setJobTitle] = useState('');
    const [company, setCompany] = useState('');
    const [jobLocation, setJobLocation] = useState('');
    const [appliedOn, setAppliedOn] = useState(null);
    const [followUp, setFollowUp] = useState(null);
    const [showAppliedOn, setShowAppliedOn] = useState(false);
    const [showFollowUp, setShowFollowUp] = useState(false);
    const [status, setStatus] = useState('wishlist');
    const [color, setColor] = useState({});
    const [excitement, setExcitement] = useState(0)
    const [redirect, setRedirect] = useState(false)
    const [keywords, setKeywords] = useState('');
    const [notes, setNotes] = useState('');
    const [description, setDescription] = useState('');
    const [additionalDetails, setAdditionalDetails] = useState('');
    let rank;
    const getJob = async () => {
        let job;
        for (let key in columnMap){
            for (let obj of columnMap[key]){
                if (obj.id == jobId) {
                    job = obj
                    break
                }
            }
        }

        setJobTitle(job.jobTitle)
        setCompany(job.company)
        setJobLocation(job.location)
        setAppliedOn(convertYYYMMDDtoDate(job.appliedOn))
        setFollowUp(convertYYYMMDDtoDate(job.followUp))
        setDescription(job.description)
        setNotes(job.notes)
        setStatus(job.job_status)
        setColor({ hex: job.color })
        setExcitement(job.excitement)
        rank = job.rank
    };
    useEffect(() => { getJob() }, [])
    const handleSubmit = async (e) => {
        e.preventDefault();
        const reqBody = {
            jobTitle: jobTitle,
            company: company,
            location: jobLocation,
            appliedOn: convertDateToYYMMDD(appliedOn),
            followUp: convertDateToYYMMDD(followUp),
            excitement: excitement,
            status: status,
            color: color.hex,
            rank: rank,
            id: jobId
        }
        console.log('reqBody', reqBody)
        let copy = {...columnMap}
        for (let key in copy){
            for (let i=0; i<copy[key].length; i++){
                if (copy[key][i].id == jobId) {
                    copy[key][i]=reqBody
                }
            }
        }
        console.log('copy', copy)
        setColumnMap(copy)
        setRedirect(true)
    };
    const onElemFocus = (e) => {
        e.target.parentElement.classList.add("focusWithText");
    };

    const onElemBlur = (e) => {
        if (e.target.value === "") {
            e.target.parentElement.classList.remove("focusWithText");
        }
    };
    useEffect(() => {
        const fieldArray = ['jobTitle', 'company', 'jobLocation']
        const myArr = []

        for (let field of fieldArray) {
            let fieldHTML = document.getElementById('add_' + field);
            myArr.push(fieldHTML)
            fieldHTML.addEventListener('focus', onElemFocus);
            fieldHTML.addEventListener('blur', onElemBlur);
        }

        return () => {

            for (let field of myArr) {
                // let fieldHTML = document.getElementById('add_' + field);
                field.removeEventListener('focus', onElemFocus);
                field.removeEventListener('blur', onElemBlur);
            }

        }
    }, []);
    return redirect ? <Navigate to='/demo' /> : (
        <div className='glass boxy'>
            <div className='job-box-background' style={{ backgroundColor: color.hex }} />
            <form id='add-job-form' className='add-job-grid' onSubmit={(e) => handleSubmit(e)}>
                <div className='modal-btn-container'>
                    <div></div>
                    <button type='submit'>UPDATE</button>
                    <div></div>
                </div>
                <div className="jobTitle">
                    <div className="inputGroup inputGroup1 focusWithText">
                        <input type="text" id="add_jobTitle" name='jobTitle' value={jobTitle} onChange={(e) => { setJobTitle(e.value) }} maxLength="256" autoComplete="off" />
                        <p className="helper helper1">Add a role or position</p>
                    </div>
                </div>
                <div className='nameAndLocation'>
                    <div className="inputGroup inputGroup2 focusWithText">
                        <input type="text" id="add_company" name='company' className="company" value={company} onChange={(e) => { setCompany(e.value) }} maxLength="256" autoComplete="off" />
                        <p className="helper helper1">Company Name</p>
                    </div>
                    <div className="inputGroup inputGroup2 focusWithText">
                        <input type="text" id="add_jobLocation" name='jobLocation' className="jobLocation" value={jobLocation} onChange={(e) => { setJobLocation(e.value) }} maxLength="256" autoComplete="off" />
                        <p className="helper helper1">Add a location</p>
                    </div>
                </div>
                <div className='appliedOn' >
                    <div className='mycalendar-container no-select'>
                        <div className='' >
                            <h5 className='d-flex cursor' onClick={() => setShowAppliedOn(prev => !prev)}>Applied On <BsCalendar2Check /></h5>
                            <div className='d-flex cursor'>
                                <h5 className='grow1' onClick={() => setShowAppliedOn(prev => !prev)}>{!!appliedOn ? <>Date: {convertToReadable(appliedOn)} </> : <>Add a date </>} </h5>
                                {!!appliedOn ? <GrFormClose className='modal-btn' onClick={() => setAppliedOn(null)} /> : null}
                            </div>
                        </div>
                        {showAppliedOn ? <Calendar className='mycalendar' onChange={(e) => { setAppliedOn(e) }} value={appliedOn} /> : null}
                    </div>
                </div>
                <div className='followUp'>
                    <div className='mycalendar-container no-select'>
                        <div className=''>
                            <h5 className='d-flex cursor' onClick={() => setShowFollowUp(prev => !prev)}>Followed Up On <BsCalendar2Check /></h5>
                            <div className='d-flex cursor'>
                                <h5 className='grow1' onClick={() => setShowFollowUp(prev => !prev)}>{!!followUp ? <>Date: {convertToReadable(followUp)} </> : <>Add a date </>} </h5>
                                {!!followUp ? <GrFormClose className='modal-btn' onClick={() => setFollowUp(null)} /> : null}
                            </div>
                        </div>
                        {showFollowUp ? <Calendar className='mycalendar' onChange={(e) => { setFollowUp(e) }} value={followUp} /> : null}
                    </div>
                </div>
                <div className='excitement'>
                    <StarRating rating={excitement} setRating={setExcitement} />
                    <ColorPicker color={color} onChange={(c) => setColor(c)} />
                </div>
                <div className="statusBar">
                    <StatusBar status={status} setStatus={setStatus} />
                </div>
            </form>
            <div className='misc'>
                <Misc
                    keywords={keywords} setKeywords={setKeywords}
                    description={description} setDescription={setDescription}
                    notes={notes} setNotes={setNotes}
                    additionalDetails={additionalDetails} setAdditionalDetails={setAdditionalDetails}
                    jobId={jobId}
                />
            </div>
        </div>
    )
};
export default JobDetailsDemo;