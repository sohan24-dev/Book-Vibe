import React, { useContext, useEffect, useState } from 'react';
import { BooksContext } from '../../context/BooksContext';
import Books from '../ui/Books';

const ListedWishList = ({sortingType}) => {
    const { wishList } = useContext(BooksContext)

    const [filteredWishlist, setfilteredWishlist] = useState(wishList)

    useEffect(() => {
        if (sortingType) {
            if (sortingType === 'pages') {
                const sortedData = [...wishList].sort((a, b) => a.totalPages - b.totalPages)
                setfilteredWishlist(sortedData)
            }
            else if (sortingType === 'rating') {
                const sortedData = [...wishList].sort((a, b) => a.rating - b.rating)
                setfilteredWishlist(sortedData)
            }
        }
    }, [sortingType, wishList])

    if (wishList.length === 0) {
        return <div className='h-70 bg-gray-100 flex items-center justify-center'>
            <h2 className='text-3xl font-bold text-gray-600'> No wish list data found </h2>
        </div>
    }
    // console.log(storedBooks, wishList);
    return (
        <div className='grid md:grid-cols-3'>
            {
                filteredWishlist.map((book, idx) => <Books key={idx} book={book}></Books>)
            }
        </div>
    );
};

export default ListedWishList;