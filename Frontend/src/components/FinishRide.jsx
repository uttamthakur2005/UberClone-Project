import React from 'react'
import { Link } from 'react-router-dom'

const FinishRide = (props) => {
    return (
        <div>
            <button
                type='button'
                aria-label='Close finish ride panel'
                onClick={() => {
                    props.setFinishRidePanel(false)
                }}
                className='mx-auto flex w-full justify-center p-1 text-gray-800'>
                <i className="text-3xl ri-arrow-down-wide-line"></i>
            </button>
            <h3 className='text-2xl font-semibold mb-5'>Finish this Ride</h3>

            <div className='flex items-center justify-between p-4 border-2 border-yellow-400 rounded-lg mt-4'>
                <div className='flex items-center gap-3 '>
                    <img className='h-12 w-11 object-cover rounded-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQqcYGzNu0cRHiMHRlvqlxOHuKSrNFtGxjElbTdzKlzw&s=10" alt="" />
                    <h2 className='text-lg font-medium'>Satyam Rai</h2>
                </div>
                <h5 className='text-lg font-semibold'>2.2 KM</h5>
            </div>

            <div className='flex gap-2 justify-between flex-col items-center'>

                <div className='w-full mt-5'>
                    <div className='flex items-center gap-5 p-2 border-b-2'>
                        <i className="ri-map-pin-user-fill"></i>
                        <div>
                            <h3 className='text-lg font-medium'>562/11-A</h3>
                            <p className='text-sm -mt-1 text-gray-600'>Palsana Chokdi, Surat</p>
                        </div>
                    </div>

                    <div className='flex items-center gap-5 p-2 border-b-2'>
                        <i className=" text-lg  ri-map-pin-2-fill"></i>
                        <div>
                            <h3 className='text-lg font-medium'>322/C</h3>
                            <p className='text-sm -mt-1 text-gray-600'>Agevole Invoation, vesu Surat</p>
                        </div>
                    </div>

                    <div className='flex items-center gap-5 p-2'>
                        <i className="ri-money-rupee-circle-fill"></i>
                        <div>
                            <h3 className='text-lg font-medium'>₹193.20</h3>
                            <p className='text-sm -mt-1 text-gray-600'>Cash Cash</p>
                        </div>
                    </div>

                </div>

                <div className='mt-10 w-full'>
                    <Link
                        to='/captain-home'
                        className='w-full mt-5 text-lg flex justify-center bg-green-600 text-white font-semibold p-3 rounded-lg'>Finish Ride</Link>
                    <p className='mt-10 text-xs'>click on finish ride button if you have completed the payment</p>

                </div>
            </div>
        </div>
    )
}

export default FinishRide
