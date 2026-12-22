import React from 'react'

const VehiclePanel = (props) => {
    return (
        <div>
            <h5
                onClick={() => {
                    props.setVehiclePanel(false)
                }}
                className='p-1 text-center w-[93%]absolute top-0'> <i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>
            <h3 className='text-2xl font-semibold mb-5'>Choose a Vehicle</h3>

            <div tabIndex={0}
            onClick={()=> {
                props.setConfirmRidePanel(true)
            }}
            className='flex border border-gray-50 focus:border-black focus:outline-none mb-2 rounded-xl w-full p-3 items-center justify-between'>
                <img className='h-14 w-15 shrink-0 object-contain' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToD_LLDcixISiTTe3NmsZeVg1WsxP7aQ0Ymg0TsQpFvw&s=10' alt="car" />
                <div className='-ml-2 w-1/2'>
                    <h4 className='font-medium text-base'>UberGo <span><i className="ri-user-3-fill"></i>4</span></h4>
                    <h5 className='font-medium text-sm'>2 Mins away</h5>
                    <p className='font-normal text-xs text-gray-600'>Affordable, compact ride</p>
                </div>
                <h2 className='shrink-0 text-lg font-semibold'>₹193.20</h2>
            </div>

            <div tabIndex={0}
            onClick={()=> {
                props.setConfirmRidePanel(true)
            }}
            className='flex border border-gray-50 focus:border-black focus:outline-none mb-2 rounded-xl w-full p-3 items-center justify-between'>
                <img className='h-14 w-15 shrink-0 object-contain' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQitGXp9ezvdonS_o__QsjajWYoul30hxBYsuooHSeRtQ&s=10' alt="car" />
                <div className='-ml-2 w-1/2'>
                    <h4 className='font-medium text-base'>Bike <span><i className="ri-user-3-fill"></i>1</span></h4>
                    <h5 className='font-medium text-sm'>3 Mins away</h5>
                    <p className='font-normal text-xs text-gray-600'>Affordable, MotorCycle ride</p>
                </div>
                <h2 className='shrink-0 text-lg font-semibold'>₹59.10</h2>
            </div>

            <div tabIndex={0}
            onClick={()=> {
                props.setConfirmRidePanel(true)
            }}
            className='flex border border-gray-50 focus:border-black focus:outline-none mb-2 rounded-xl w-full p-3 items-center justify-between'>
                <img className='h-13 w-15 shrink-0 object-contain' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVGKyV5XqJKCn_QIUL4FH8AALErdkvntkPTEFXIDRaag&s=10' alt="car" />
                <div className='-ml-2 w-1/2'>
                    <h4 className='font-medium text-base'>UberAuto <span><i className="ri-user-3-fill"></i>3</span></h4>
                    <h5 className='font-medium text-sm'>3 Mins away</h5>
                    <p className='font-normal text-xs text-gray-600'>Affordable, Auto ride</p>
                </div>
                <h2 className='shrink-0 text-lg font-semibold'>₹113.30</h2>
            </div>
        </div>
    )
}

export default VehiclePanel
