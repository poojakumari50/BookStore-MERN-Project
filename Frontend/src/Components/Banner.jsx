import React from 'react'
import banner from "../../public/Banner.png";


function Banner() {
  return (
    <>
      {/* Main Div */}
      <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10'>

        {/* Left Div */}
        <div className='w-full order-2 md:order-1 md:w-1/2 mt-15 md:mt-32'>

          {/* H1 P and Input Div */}
          <div className='space-y-12'>
            <h1 className='text-4xl font-bold'>Hello, Welcome here to learn something <span className='text-orange-600'>new everyday!!!</span></h1>
            <p className='text-l'>Discover books that don’t just teach — they transform.
              From coding fundamentals to career-boosting skills,
              one page a day can change your tomorrow. Start learning today, your future self will thank you.</p>

            {/* Input */}
            {/* <label className="input validator">
              <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input type="email" placeholder="Enter your email to login" required />
            </label> */}
          </div>

          {/* Button  */}
          <button className="btn mt-18 btn-active btn-secondary bg-orange-600">Let’s get started</button>
        </div>

        {/* Right Div */}
        <div className='order-1 w-full md:w-1/2 flex justify-center'>
          <img src={banner} alt="" />
        </div>

      </div>

    </>
  )
}

export default Banner