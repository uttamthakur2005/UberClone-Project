import React from 'react'

const LookingForDriver = (props) => {
    return (
        <div>
            <h5
                onClick={() => {
                    props.setVehicleFound(false)
                }}
                className='p-1 text-center w-[93%]absolute top-0'> <i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>
            <h3 className='text-2xl font-semibold mb-5'>Looking for a Driver</h3>

            <div className='flex gap-2 justify-between flex-col items-center'>
                <img className='h-30 -mb-1' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToD_LLDcixISiTTe3NmsZeVg1WsxP7aQ0Ymg0TsQpFvw&s=10" alt="" />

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
            </div>
        </div>
    )
}

export default LookingForDriver
