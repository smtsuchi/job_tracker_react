import React from 'react';
import '../css/Loading.css';

const Loading = () => (
    <div className='route-loading' role='status' aria-live='polite'>
        <span className='route-loading__spinner' />
        <span className='sr-only'>Loading…</span>
    </div>
);

export default Loading;
