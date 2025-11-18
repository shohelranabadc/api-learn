import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex bg-green-600 h-12'>
        <div className='flex items-center justify-center min-w-40 bg-amber-200'>
            <a href="/" className='text-2xl'>Logo</a>
        </div>
        <div>
            <ul className='flex items-center justify-center space-x-4'>
                <li><a href="/">Home</a></li>
                <li><a href="http://localhost/api-learn/backend/api/products.php">Products</a></li>
            </ul>
        </div>
    </nav>
  )
}

export default Navbar