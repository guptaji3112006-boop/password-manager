import React from 'react'

const Footer = () => {
  return (<>

    <footer className="bg-[#000000] text-white flex w-full items-center justify-between gap-4 px-4 py-3 text-center">
      <img className="h-12 w-auto object-contain shrink-0" src="/icons/logo.png" alt="VAULIX" />
      <div className="mx-auto container">
        <p>&copy; {new Date().getFullYear()} VAULIX Designed and developed by <a href="https://www.linkedin.com/in/ratnesh-gupta-4a6bb137a/ "target="_blank" rel="noopener noreferrer" className='font-bold text-slate-100'>Ratnesh Gupta</a> . All rights reserved.</p>
      </div> 
    </footer>
  </>
  )
}

export default Footer
