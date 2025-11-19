import {  useState } from 'react';
import { AiFillEdit } from 'react-icons/ai';


const REACT_APP_BACKEND_URL = process.env.REACT_APP_BACKEND_URL


const Keywords = ({ keywords, setKeywords, description, setDescription, currentUser, jobId }) => {
    const [editDescription, setEditDescription] = useState(false);
    const [tempDescription, setTempDescription] = useState('');
    const handleSubmit = async (e) => {
        e.preventDefault();
        const d = tempDescription?tempDescription:description
        const res = await fetch(`${REACT_APP_BACKEND_URL}/jobs/description/update/${jobId}/`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                "Authorization": `Token ${currentUser.token}`
            },
            body: JSON.stringify({
                description: d
            })
        })
        const data = await res.json()
        console.log(data)
        if (data.status_code === 'success') {
            setDescription(d)
            setEditDescription(false)
        }
    };
    return (
        <div className='misc-box-container'>
            <div className='keywords__job-description'>
                <h2>Job Description <AiFillEdit className='cursor' onClick={()=>setEditDescription(true)}/></h2>
                {editDescription?
                <div>
                    <textarea className='keywords__textarea' rows={16} defaultValue={description} onChange={(e)=>{setTempDescription(e.target.value)}}>
                    </textarea>
                    <div>
                        <button onClick={(e)=>handleSubmit(e)}>Save</button>
                        <button onClick={()=>setEditDescription(false)}>Cancel</button>
                    </div>
                </div>
                :
                <p>
                    {description}
                </p>
                }
            </div>
            <div className='keywords__skills'>
                <h2>Skills</h2>
            </div>
        </div>
    )
};
export default Keywords