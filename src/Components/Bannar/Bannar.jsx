import React from 'react';
import bannarImg from '../../assets/books.jpg'
const Bannar = () => {
    return (
        <div className='flex items-center flex-row-reverse my-8 justify-between'>
            <div className='font-bold text-3xl'>
                <h1> Reprehenderit iure aliquid perferendis.</h1>
                <button className='btn btn-primary mt-6'>Test btn</button>
            </div>
            <div>
                <img className='w-2/3 ' src={bannarImg} alt="" />
            </div>
        </div>
    );
};

export default Bannar;