
import React from 'react';

function Awards() {
    return (
        <div className='container mt-5'>
            <div className='row align-items-center'>

                {/* Left side */}
                <div className='col-6 p-5'>
                    <img
                        src='/media/images/largestBroker.svg'
                        alt='Largest Broker'
                        className='img-fluid'
                    />
                </div>

                {/* Right side */}
                <div className='col-6 p-5'>
                    <h1 className='mt-3'>
                        Largest stock broker in India
                    </h1>

                    <p className='mb-5'>
                        2+ million Zerodha clients contribute to over
                        15% of all retail order volumes in India daily
                        by trading and investing in:
                    </p>

                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                                <li>Futures and Options</li>
                                <li>Commodity derivatives</li>
                                <li>Currency derivatives</li>
                            </ul>
                        </div>

                        <div className='col-6'>
                            <ul>
                                <li>Stocks & IPO's</li>
                                <li>Direct mutual funds</li>
                                <li>Bonds & govt. securities</li>
                            </ul>
                        </div>
                    </div>
                    <img src='/media/images/pressLogos.png' style={{width: "90%"}} alt='Award' />
                </div>

            </div>
        </div>
    );
}

export default Awards;
