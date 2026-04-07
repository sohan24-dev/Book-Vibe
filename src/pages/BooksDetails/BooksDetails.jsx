import React, { useContext} from 'react';
import { useLoaderData, useParams } from 'react-router';
import { BooksContext } from '../../context/BooksContext';

const BooksDetails = () => {
    const { bookId: id } = useParams();
    // console.log(bookId);
    const books = useLoaderData()
    // console.log(books);

    const expectedBook = books.find(b => b.bookId == id)
    // console.log(expectedBook);
    const { bookName,
        author,
        image,
        review,
        totalPages,
        rating,
        category,
        tags,
        publisher,
        yearOfPublishing
    } = expectedBook


    const {handleMarkAsRead,handleWishList} = useContext(BooksContext)
    // const {handleWishList} = useContext(BooksContext)
    console.log(handleMarkAsRead);

    return (
        <div className=" bg-base-100 shadow-sm container mx-auto mt-4 grid grid-cols-1 md:grid-cols-3 gap-10 p-6">
            <div>
                <figure className=' bg-[#F3F3F3] rounded-2xl col-span-1 h-full flex items-center'>
                    <img
                        className='max-h-[400px] w-[70%] mx-auto object-contain'
                        src={image}
                        alt=""
                    />
                </figure>
            </div>
            <div className="col-span-2 space-y-3">
                <h2 className="card-title text-2xl">{bookName}</h2>
                <h2 className="card-title">By: {author}</h2>
                <p className='py-2 border-y'>{category}</p>
                <p className=''>Review: {review}</p>
                <div className='flex items-center gap-2 p-2'>
                    {tags.map((tag, idx) => (
                        <div key={idx} className="badge text-green-500 bg-green-50 font-bold">{tag}</div>

                    ))}
                </div>
                <div className=" border-t space-y-2">
                    <div className='flex justify-between items-center gap-2'>
                        <span>Number of Pages:</span> <span>{totalPages}</span>
                    </div>
                    <div className='flex justify-between items-center gap-2'>
                        <span>Publisher:</span> <span>{publisher}</span>
                    </div>
                    <div className='flex justify-between items-center gap-2'>
                        <span>Year of Publishing:</span> <span>{yearOfPublishing}</span>
                    </div>
                    <div className='flex justify-between items-center gap-2'>
                        <span>Rating</span> <span>{rating}</span>
                    </div>
                    <div className='flex items-center gap-2'>
                        <button onClick={() => handleMarkAsRead(expectedBook)} className="btn ">Mark as  Read</button>
                        <button onClick={()=> handleWishList(expectedBook)} className="btn btn-primary">Add to  Wishlist</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BooksDetails;