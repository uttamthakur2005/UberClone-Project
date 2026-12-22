import React from 'react'

const LocationSearchPanel = (props) => {

  // Sample array for location
  const locations = [
    "24C, Near Kapoor's cafe, Seriyans Coding School, bhopal",
    "22A, Near Malhotra cafe, Seriyans Coding School, bhopal",
    "18B, Near Thakur's cafe, Seriyans Coding School, bhopal",
    "16A, Near Decent hotel, Seriyans Coding School, bhopal"
  ]

  return (
    <div>
      {/* This is just a sample data */}

      {
        locations.map((elem, idx)=> {
          return <div key={idx} onClick={()=> {
            props.setVehiclePanel(true)
            props.setPanelOpen(false)
          }} className='flex border-2 p-3 border-gray-50 active:border-black rounded-xl items-center gap-1.5 my-2 justify-start'>
        <h2 className='bg-[#eee] h-10 w-14  flex items-center justify-center rounded-full'><i className="ri-map-pin-fill text-xl"></i></h2>
      <h4 className='font-medium'>{elem}</h4>
      </div>
        })
      }

    </div>
  )
}

export default LocationSearchPanel
