import React from 'react'

const Footer = () => {
  return (<>
    
    <footer className=" bg-[#000000] text-white py-6   w-full text-center  ">
      <div className="container mx-auto">
        <p>&copy; {new Date().getFullYear()} PassVault. All rights reserved.</p>
      </div> 
    </footer>
  </>
  )
}

export default Footer
