// import React, { useEffect, useState } from 'react';

import { Suspense } from "react";
import Book from "../Book/Book";


const Books = ({ data }) => {
    // const [allBooks, setAllBooks] = useState([]);
    // useEffect(() => {
    //     fetch('Books.json')
    //         .then(res => res.json())
    //         .then(data => setAllBooks(data))
    //         console.log(allBooks)
    // })
    // console.log(data)

    return (
        <div>
            <h1 className="text-3xl font-bold my-12 text-center">Books</h1>
            <Suspense fallback={<h2>Loade....</h2>}>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {
                        data.map(singleBook => <Book key={singleBook.bookId} singleBook={singleBook}></Book>)
                    }
                </div>
            </Suspense>
        </div>
    );
};

export default Books;