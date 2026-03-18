import React from 'react';

const Book = ({ singleBook }) => {
    console.log(singleBook)
    const { author, bookName, category, image, publisher, rating, review } = singleBook;
    return (
        <div className="card bg-base-100 shadow-sm border-2">
            <figure>
                <img className='h-64 w-2/4 p-4'
                    src={image}
                    alt="Shoes" />
            </figure>
            <div className="card-actions justify-center gap-8 mt-6 ">
                <div className="badge  text-green-400">Book</div>
                <div className="badge  text-green-400">Products</div>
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
    );
};

export default Book;