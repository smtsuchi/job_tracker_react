import { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import StarRating from '../components/StarRating';
import StatusBar from '../components/StatusBar';
import { CirclePicker } from 'react-color';
import { convertDateToYYMMDD, convertYYYMMDDtoDate, convertToReadable } from '../times';
import { GrFormClose } from 'react-icons/gr';
import { BsCalendar2Check } from 'react-icons/bs';
import Misc from '../components/Misc';
import Container from '../components/Container';
import { LogoInput } from '../components/LogoInput';

const REACT_APP_BACKEND_URL = process.env.REACT_APP_BACKEND_URL


const JobDetails = ({ currentUser }) => {
    const { jobId } = useParams();

    const [jobTitle, setJobTitle] = useState('');
    const [company, setCompany] = useState('');
    const [logoUrl, setLogoUrl] = useState('');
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
        const res = await fetch(`${REACT_APP_BACKEND_URL}/jobs/${jobId}/`, {
            method: "GET",
            headers: {
                "Authorization": `Token ${currentUser.token}`
            }
        });
        const data = await res.json();
        console.log(data)

        setJobTitle(data.data.jobTitle)
        setCompany(data.data.company)
        setLogoUrl(data.data.logo_url)
        setJobLocation(data.data.location)
        setAppliedOn(convertYYYMMDDtoDate(data.data.appliedOn))
        setFollowUp(convertYYYMMDDtoDate(data.data.followUp))
        setDescription(data.data.description)
        setNotes(data.data.notes)
        setStatus(data.job_status)
        setColor({ hex: data.data.color })
        setExcitement(data.data.excitement)
        rank = data.data.rank
    };
    useEffect(() => { getJob() }, [])
    const handleSubmit = async (e) => {
        e.preventDefault();
        const reqBody = {
            job_title: jobTitle,
            company: company,
            location: jobLocation,
            applied_on: convertDateToYYMMDD(appliedOn),
            follow_up: convertDateToYYMMDD(followUp),
            excitement: excitement,
            status: status,
            color: color.hex,
            rank: rank,
            logo_url: logoUrl
        }
        console.log('reqBody', reqBody)
        const res = await fetch(`${REACT_APP_BACKEND_URL}/jobs/update/${jobId}/`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                "Authorization": `Token ${currentUser.token}`
            },
            body: JSON.stringify(reqBody)
        });
        const data = await res.json();
        console.log(data)
        if (data.status_code === 'success') { setRedirect(true) }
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
    return redirect ? <Navigate to='/' /> : (
        <div className='glass boxy'>
            <div className='job-box-background' style={{ backgroundColor: color.hex }} />
            <form id='add-job-form' className='add-job-grid gap-5' onSubmit={(e) => handleSubmit(e)}>
                <div className='modal-btn-container'>
                    <div></div>
                    <button type='submit' style={{color: color.hex==='#ffeb3b'||color.hex===''? '#212121' : 'white'}}>UPDATE</button>
                    <div >
                    </div>
                </div>
                <div className='logo justify-self-center'>
                    <LogoInput logoUrl={logoUrl} setLogoUrl={setLogoUrl}/>
                </div>
                <div className="jobTitle">
                    <div className="inputGroup inputGroup1 focusWithText">
                        <input type="text" id="add_jobTitle" name='jobTitle' value={jobTitle} onChange={(e) => { setJobTitle(e.target.value) }} maxLength="256" autoComplete="off" />
                        <p className="helper helper1">Add a role or position</p>
                    </div>
                </div>
                <div className='nameAndLocation'>
                    <div className="inputGroup inputGroup2 focusWithText">
                        <input type="text" id="add_company" name='company' className="company" value={company} onChange={(e) => { setCompany(e.target.value) }} maxLength="256" autoComplete="off" />
                        <p className="helper helper1">Company Name</p>
                    </div>
                    <div className="inputGroup inputGroup2 focusWithText">
                        <input type="text" id="add_jobLocation" name='jobLocation' className="jobLocation" value={jobLocation} onChange={(e) => { setJobLocation(e.target.value) }} maxLength="256" autoComplete="off" />
                        <p className="helper helper1">Add a location</p>
                    </div>
                </div>
                <div className='appliedOn' >
                    <div className='mycalendar-container no-select'>
                        <div className='' >
                            <h5 className='flex cursor font-semibold items-center' onClick={() => setShowAppliedOn(prev => !prev)}>
                                Applied On &nbsp; <BsCalendar2Check />
                            </h5>
                            <div className='flex cursor'>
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
                            <h5 className='d-flex cursor font-semibold items-center' onClick={() => setShowFollowUp(prev => !prev)}>
                                Followed Up On &nbsp; <BsCalendar2Check />
                            </h5>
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
                    <div className='flex justify-center'>
                        <CirclePicker onChange={(c) => setColor(c)} />
                    </div>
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
                    currentUser={currentUser}
                    jobId={jobId}
                    color={color}
                />
            </div>
        </div>
    )
};
export default JobDetails;