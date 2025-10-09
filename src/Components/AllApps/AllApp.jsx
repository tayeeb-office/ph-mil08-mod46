import React from 'react';
import { FaArrowDown } from "react-icons/fa";
import { MdOutlineStar } from "react-icons/md";
import { Link } from 'react-router-dom';

const AllApp = ({data}) => {

    const {image, title,id, ratingAvg, downloads  }= data;
    

    return (
        <Link to={`/details/${id}`}>

            

            <div className='mb-[16px]'>
                            <div className="card bg-base-100 w-[320px] shadow-sm">
                                <figure>
                                    <img className='pt-[30px]'
                                        src={image}
                                        alt="App icon" />
                                </figure>
                                <div className="card-body">
                                    <h2 className="card-title">{title}</h2>
                                    <div className="card-actions justify-between">
                                        <div className="btn text-[#00D390]"><FaArrowDown />{downloads}</div>
                                        <div className="btn text-[#FF8811]"><MdOutlineStar />{ratingAvg}</div>
                                    </div>
                                </div>
                            </div>
            </div>

        </Link>
    );
};

export default AllApp;