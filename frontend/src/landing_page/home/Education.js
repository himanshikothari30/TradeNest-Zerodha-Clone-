
import React from 'react';

function Education() {
    return (
        <div className='container mt-5'>
            <div className='row align-items-center'>

                {/* Left side content */}
                <div className='col-md-5'>
                    <h1 className='mb-3'>
                        Free and open market education
                    </h1>

                    <p>
                        Varsity, the largest online stock market
                        education book in the world covering
                        everything from the basics to advanced trading.
                    </p>

                    <a href='/products'>
                        Varsity
                        <i className="fa-solid fa-arrow-right-long"></i>
                    </a>

                    <p className='mt-3'>
                        TradingQ&A, the most active trading and
                        investment community in India for all your
                        market related queries.
                    </p>

                    <a href='/products'>
                        TradingQ&A
                        <i className="fa-solid fa-arrow-right-long"></i>
                    </a>
                </div>

                {/* Right side image */}
                <div className='col-md-7'>
                    <img
                        src='/media/images/varsity.png'
                        alt='Varsity'
                        className='img-fluid'
                    />
                </div>

            </div>
        </div>
    );
}

export default Education;
