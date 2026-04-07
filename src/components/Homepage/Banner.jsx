import React from 'react';
import Bookimg from '../../assets/assets/hero_img.jpg'

const Banner = () => {
    return (
        <div className="hero bg-base-200 min-h-[70vh] rounded-2xl my-8 container mx-auto">
            <div className="hero-content w-full grid  md:grid-cols-2 p-10 gap-10 grid-cols-1">
                <div>
                    <h1 className="text-5xl font-bold">Books to freshen up your bookshelf</h1>
                    <button className="btn btn-success mt-4">View The List</button>
                </div>
                <img
                    src={Bookimg}
                />
            </div>
        </div>
    );
};

export default Banner;