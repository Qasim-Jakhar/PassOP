import React from 'react'

const Navbar = () => {
  return (
    //[#bbffc4]
    <nav className="bg-slate-700 fixed top-0 md:w-full w-screen z-10 nav">
        <div className='mycontainer flex justify-between items-center p-2 h-14 text-white'>

        <div className='logo font-bold text-2xl '>
            <span className="text-green-700">
            &lt;
            </span>
            Pass
            <span className="text-green-700">
            OP/&gt;
            </span>
            </div>
      {/* <ul>
        <li className='flex gap-4 font-semibold'>
            <a href="/" className='hover:font-bold'>Home</a>
            <a href="#" className='hover:font-bold'>About</a>
            <a href="#" className='hover:font-bold'>Contact</a>
        </li>
      </ul> */}
      <button title='View source on Github' onClick={()=>location.href="https://github.com/Qasim-Jakhar/PassOP"} className='bg-green-900 flex gap-4 text-xl rounded-md px-6 py-2 items-center ring-white ring-1'>
        <svg className=''
      xmlns="http://www.w3.org/2000/svg"
      width={34}
      height={34}
      viewBox="0 0 98 96"
      fill="currentColor"
    >
      <path d="M49 0C21.9 0 0 21.9 0 49c0 21.7 14 40.1 33.4 46.6 2.4.4 3.3-1 3.3-2.3 0-1.1 0-4.8-.1-8.7-13.6 3-16.5-5.8-16.5-5.8-2.2-5.7-5.5-7.2-5.5-7.2-4.5-3.1.3-3 .3-3 5 .3 7.7 5.2 7.7 5.2 4.4 7.6 11.5 5.4 14.3 4.1.4-3.2 1.7-5.4 3.1-6.6-10.8-1.2-22.2-5.4-22.2-24.2 0-5.4 1.9-9.8 5.1-13.3-.5-1.2-2.2-6.2.5-12.8 0 0 4.2-1.3 13.8 5.1 4-1.1 8.3-1.7 12.6-1.7s8.6.6 12.6 1.7c9.6-6.5 13.8-5.1 13.8-5.1 2.7 6.6 1 11.6.5 12.8 3.2 3.5 5.1 7.9 5.1 13.3 0 18.9-11.4 23-22.3 24.2 1.8 1.5 3.3 4.5 3.3 9.2 0 6.6-.1 11.9-.1 13.5 0 1.3.9 2.8 3.3 2.3C84 89.1 98 70.7 98 49 98 21.9 76.1 0 49 0z" />
    </svg>
    Github
      </button>
        </div>
    </nav>
  )
}

export default Navbar
