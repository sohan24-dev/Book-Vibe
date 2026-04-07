// import React, { useContext } from 'react';
// import { BooksContext } from '../../context/BooksContext';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import LIstedReadList from '../../components/ListedBook/LIstedReadList';
import ListedWishList from '../../components/ListedBook/ListedWishList';
import { useState } from 'react';

const Books = () => {
    const [sortingType,setSortingType] = useState('');
    // const { storedBooks, wishList } = useContext(BooksContext)
    // console.log(storedBooks, wishList);
    console.log(sortingType);
    return (
        <div className='container mx-auto my-4'>
            <div className='flex justify-center'>
                <div className="dropdown dropdown-start">
                <div tabIndex={0} role="button" className="btn m-1">Sort by ⬇️</div>
                <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-40 p-2 shadow-sm">
                    <li onClick={()=> setSortingType('pages')}><a>Pages</a></li>
                    <li onClick={()=> setSortingType('rating')}><a>Rating</a></li>
                </ul>
            </div>
            </div>
            
            <Tabs>
                <TabList>
                    <Tab>Read List</Tab>
                    <Tab>Wish List</Tab>
                </TabList>

                <TabPanel>
                    <LIstedReadList sortingType={sortingType}></LIstedReadList>
                </TabPanel>
                <TabPanel>
                    <ListedWishList sortingType={sortingType}></ListedWishList>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default Books;