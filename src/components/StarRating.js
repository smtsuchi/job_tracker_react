import { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import '../css/StarRating.css';

const StarRating = ({ rating, setRating }) => {
    const [hover, setHover] = useState(null);
  return (
    <div className='stars'>
        <input type='radio' name='excitement' value={0} checked={rating===0} onChange={()=>{}}/>
        {[...Array(5)].map((star,i) => {
            const ratingValue = i + 1;
            return (
                <label key={`star${i}`}>
                    <input 
                        type='radio'
                        name='excitement'
                        value={ratingValue}
                        onClick={() => setRating(ratingValue)}
                    />
                    <FaStar
                        className='star'
                        color={ratingValue <= (hover || rating ) ? '#ffc107' : '#e4e5e9'}
                        size={45}
                        onMouseEnter={()=> setHover(ratingValue)}
                        onMouseLeave={()=> setHover(null)}
                    />
                </label>
            )
        })}
    </div>
  )
};
export default StarRating;
