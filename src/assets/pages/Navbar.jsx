import React from 'react'

const Navbar = () => {
  return (
    <header className="text-blue-50 body-font bg-blue-600 sticky top-0 left-0 z-10">
       
  <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
    <a className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        className="w-10 h-10 text-white p-2 bg-indigo-500 rounded-full"
        viewBox="0 0 24 24"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
      <span className="ml-3 text-xl">mehendi art</span>
    </a>
    <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center">
      <a className="mr-5 hover:text-gray-900 cursor-pointer" href='#home'>home</a>
      <a className="mr-5 hover:text-gray-900 cursor-pointer" href='# services'>services</a>
      <a className="mr-5 hover:text-gray-900 cursor-pointer" href='# contact'>contact</a>
      <a className="mr-5 hover:text-gray-900 cursor-pointer" href='#testimonials'>testimonials</a>
    </nav>
    <button className="inline-flex items-center bg-amber-600 border-0 py-1 px-3 focus:outline-none hover:bg-gray-200 rounded text-base mt-4 md:mt-0">
      login
      
    </button>
  </div>
</header>

  )
}

export default Navbar