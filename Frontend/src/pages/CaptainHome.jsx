import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import CaptainDetails from '../components/CaptainDetails'
import RidePop from '../components/RidePop'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ConfirmRidePop from '../components/ConfirmRidePop'

const CaptainHome = () => {

  const ridePopupPanelRef = useRef(null)
  const ConfirmRidePopupPanelRef = useRef(null)

  const [ridePopPanel, setRidePopPanel] = useState(true)
  const [confirmRidePopPanel, setConfirmRidePopPanel] = useState(false)

   useGSAP(() => {
    if (ridePopPanel) {
      gsap.to(ridePopupPanelRef.current, {
        transform: 'translateY(0)'
      })
    } else {
      gsap.to(ridePopupPanelRef.current, {
        transform: 'translateY(100%)'
      })
    }
  }, [ridePopPanel])


   useGSAP(() => {
    if (confirmRidePopPanel) {
      gsap.to(ConfirmRidePopupPanelRef.current, {
        transform: 'translateY(0)'
      })
    } else {
      gsap.to(ConfirmRidePopupPanelRef.current, {
        transform: 'translateY(100%)'
      })
    }
  }, [confirmRidePopPanel])


  return (
    <div className='h-screen'>
      <div className='fixed p-6 top-0 flex items-center justify-between w-screen'>
        <img className='w-16' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" alt="Uber" />
        <Link to='/captain-login' className='h-10 w-10 bg-white flex items-center justify-center rounded-full'>
          <i className="text-lg font-medium ri-logout-box-r-line"></i>
        </Link>
      </div>
      <div className='h-3/5'>
        <img className='h-full w-full object-cover' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrTkHb14vVfomlEOWqrpKvN6xHaP6rHYlw0HnrqcTEEw&s=10" alt="" />
      </div>

      <div className='h-2/5 p-6'>
        <CaptainDetails />
      </div>

      <div ref={ridePopupPanelRef} className='fixed bottom-0 w-full translate-y-full z-10 bg-white px-3 py-2 pt-1'>
         <RidePop setRidePopPanel={setRidePopPanel} setConfirmRidePopPanel={setConfirmRidePopPanel} />
      </div>

      <div ref={ConfirmRidePopupPanelRef} className='fixed bottom-0 w-full translate-y-full z-10 bg-white px-3 py-2 pt-1'>
         <ConfirmRidePop setConfirmRidePopPanel={setConfirmRidePopPanel} setRidePopPanel={setRidePopPanel} />
      </div>

    </div>
  )
}

export default CaptainHome
