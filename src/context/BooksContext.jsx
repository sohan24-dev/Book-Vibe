import React, { createContext, useState } from 'react';
import { toast } from 'react-toastify';

export const BooksContext = createContext()

const BookProvider = ({ children }) => {

    const [storedBooks, setStoreBooks] = useState([])
    const [wishList, setwishList] = useState([])

    const handleMarkAsRead = (currentBook) => {
        // step 1  store book id or store book oject 
        // step 2 where to store  
        // step 3 array or collection 
        // step 4 if the book as alrealdy exist then show a alert or toast 
        // step 5 if not then add the book in the array or collection 
        // console.log(currentBook);
        const isExistInReadList = wishList.find(idx => idx.bookId === currentBook.bookId)
        if (isExistInReadList) {
            toast.error(`${currentBook.bookName} is already in wish list`)
            return;
        }

        const isExistBook = storedBooks.find(idx => idx.bookId === currentBook.bookId)
        if (isExistBook) {
            toast.error(`${currentBook.bookName} is already exist`)
        }
        else {
            setStoreBooks([...storedBooks, currentBook])
            toast.success(`${currentBook.bookName} is added`)
        }

    };
    const handleWishList = (currentBook) => {
        // step 1  store book id or store book oject 
        // step 2 where to store  
        // step 3 array or collection 
        // step 4 if the book as alrealdy exist then show a alert or toast 
        // step 5 if not then add the book in the array or collection 
        // console.log(currentBook);
        const isExistInReadList = storedBooks.find(idx => idx.bookId === currentBook.bookId)
        if (isExistInReadList) {
            toast.error(`${currentBook.bookName} is already in read list`)
            return;
        }

        const isExistBook = wishList.find(idx => idx.bookId === currentBook.bookId)
        if (isExistBook) {
            toast.error(`${currentBook.bookName} is already exist`)
        }
        else {
            toast.success(`${currentBook.bookName} is added in wish list`)
            setwishList([...wishList, currentBook])
        }

    };
    const data = {
        storedBooks,
        setStoreBooks,
        handleMarkAsRead,
        setwishList,
        wishList,
        handleWishList
    };
    return (<BooksContext.Provider value={data}>
        {children}
    </BooksContext.Provider>)
};

export default BookProvider;