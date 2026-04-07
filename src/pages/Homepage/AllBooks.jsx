import React, { use } from 'react';
import Books from '../../components/ui/Books';

const booksPromise = fetch('/booksData.json').then(res => res.json())

const AllBooks = () => {
    const books = use(booksPromise)
    // console.log(books);
    return (
        <div className='my-12 container mx-auto'>
            <h2 className='font-bold text-3xl text-center'>Books</h2>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-7'>
                {
                    books.map((book, idx) => {
                        return (
                            <Books book={book} key={idx}></Books>
                           )
                    })
                }
            </div>
        </div>
    );
};

export default AllBooks;