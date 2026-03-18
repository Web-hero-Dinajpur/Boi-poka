import React from 'react';
import { Link } from 'react-router';

const Book = ({ singleBook }) => {
    // console.log(singleBook)
    const { author, bookId, bookName, category, image, rating, tags } = singleBook;
    return (
        <Link to={`/bookdetails/${bookId}`}>
            <div className="card bg-base-100 shadow-sm border-2">
                <figure>
                    <img className='h-64 w-2/4 p-4'
                        src={image}
                        alt="Shoes" />
                </figure>
                <div className="card-actions justify-center gap-8 mt-6 text-green-400">
                    {
                        tags.map((btn) => <button key={btn.bookId}>{btn}</button>)
                    }
                </div>
                <div className="card-body">
                    <h2 className="card-title font-bold"> {bookName} </h2>
                    <p>By: {author}</p>
                </div>
                <div className="card-actions justify-between mb-6 mx-6">
                    <div className="badge">{category}</div>
                    <div className="badge">{rating}</div>
                </div>

            </div>
        </Link>
    );
};

export default Book;