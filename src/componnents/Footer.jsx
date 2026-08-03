import React from 'react'

const Footer = () => {
  return (
    <div className='bg-slate-800 text-white flex flex-col justify-center items-center w-full foot gap-1 py-1'>
      <div className='logo font-bold text-2xl '>
            <span className="text-green-700">
            &lt;
            </span>
            Pass
            <span className="text-green-700">
            OP/&gt;
            </span>
            </div>
            <div className='flex justify-center items-center'>
                Created with <img width={25} className='mx-3' src="heart.svg" alt="Love" /> by Qasim-Jakhar
            </div>
    </div>
  )
}

export default Footer
