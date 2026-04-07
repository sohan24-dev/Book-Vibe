import React, { useContext, useEffect, useState } from 'react';
import { BooksContext } from '../../context/BooksContext';
import Books from '../ui/Books';

const LIstedReadList = ({ sortingType }) => {
  const { storedBooks } = useContext(BooksContext)
  // console.log(storedBooks, wishList);
  // console.log(storedBooks);

  const [filteredReadlist, setfilteredReadlist] = useState(storedBooks)

  useEffect(() => {
    if (sortingType) {
      if (sortingType === 'pages') {
        const sortedData = [...storedBooks].sort((a, b) => a.totalPages - b.totalPages)
        setfilteredReadlist(sortedData)
      }
      else if (sortingType === 'rating') {
        const sortedData = [...storedBooks].sort((a, b) => a.rating - b.rating)
        setfilteredReadlist(sortedData)
      }
    }
  }, [sortingType, storedBooks])



  if (storedBooks.length === 0) {
    return <div className='h-70 bg-gray-100 flex items-center justify-center'>
      <h2 className='text-3xl font-bold text-gray-600'> No read list data found </h2>
    </div>
  }
  return (
    <div className='grid md:grid-cols-3'>
      {
        filteredReadlist.map((book, idx) => <Books key={idx} book={book}></Books>)
      }
    </div>
  );
};

export default LIstedReadList;