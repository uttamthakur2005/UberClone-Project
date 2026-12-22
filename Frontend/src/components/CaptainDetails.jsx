import React from 'react'

const CaptainDetails = () => {
  return (
    <div>
      <div className='flex items-center justify-between'>
          <div className='flex items-center justify-start gap-3'>
            <img className='h-10 w-10 rounded-full object-cover' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0FMZ3KXD_MBqt2SEBiRYHO_qYYpK59srdVt5nnUEYnQ&s=10" alt="" />
            <h4 className='text-lg font-medium'>Chusar bhai</h4>
          </div>
          <div>
            <h4 className='text-xl font-semibold'>₹295.5</h4>
            <p className='text-sm tex3-l mb-2 ray-600'>Earned</p>
          </div>
        </div>
        <div className='flex p-3 mt-8 bg-gray-100 justify-center gap-4 items-start rounded-xl'>
          <div className='text-center'>
            <i className="text-3xl mb-2  font-thin ri-timer-2-line"></i>
            <h5 className='text-lg font-medium'>10.2</h5>
            <p className='text-sm text-gray-600'>Hours Online</p>
          </div>
          <div className='text-center'>
            <i className="text-3xl mb-2  font-thin ri-speed-up-fill"></i>
            <h5 className='text-lg font-medium'>40KM</h5>
            <p className='text-sm text-gray-600'>Distance</p>
          </div>
          <div className='text-center'>
            <i className="text-3xl mb-2  font-thin ri-booklet-line"></i>
            <h5 className='text-lg font-medium'>20</h5>
            <p className='text-sm text-gray-600'>Hours Online</p>
          </div>
        </div>
    </div>
  )
}

export default CaptainDetails
