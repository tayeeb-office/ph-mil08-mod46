import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const AppDetails = () => {

    const { id } = useParams();
    const AppID = parseInt(id);
    const AllData = useLoaderData();
    const SingleData = AllData.find(singleApp => singleApp.id === AppID);
    // const { image, } = SingleData;

    return (
        <div>
            <h1>Hello</h1>
            <div>
                {/* <div className="card card-side bg-base-100 shadow-sm">
                    <figure>
                        <img
                            src={image}
                            alt="App icon" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">New movie is released!</h2>
                        <p>Click the button to watch on Jetflix app.</p>
                        <div className="card-actions justify-end">
                            <button className="btn btn-primary">Watch</button>
                        </div>
                    </div>
                </div> */}
            </div>
        </div>
    );
};

export default AppDetails;