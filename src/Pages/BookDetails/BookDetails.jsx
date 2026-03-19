import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoredDb } from '../Utility/addToDb';

const BookDetails = () => {
    const { id } = useParams();
    const bookId = parseInt(id)
    const bookData = useLoaderData();
    const singleBook = bookData?.find(book => book.bookId === bookId)
    // console.loFg(singleBook);
    const { bookName, image, author, category, rating, review } = singleBook || {};

    const handlemarkAsRead = id => {
        addToStoredDb(id)
    }
    return (
        <div className='p-8 my-8 flex gap-8'>
            <img className='w-2/9' src={image} alt="" />
            <div>
                <h2 className='font-bold text-3xl mb-6'>{bookName}</h2>
                <p>By : {author}</p>
                <br />
                <p>{category}</p>
                <br />
                <p>{review}</p>
                <span>Tg</span>
                <br className='bg-black w-full' />
                <h1>Number of pages: 278</h1>
                <span>Rating : {rating}</span>
                <div className="card-actions mb-6 mt-6">
                    <div onClick={() => handlemarkAsRead(id)} className="btn btn-primary">Mark As Read</div>
                    <div className="btn btn-accent">Add to WishList</div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;