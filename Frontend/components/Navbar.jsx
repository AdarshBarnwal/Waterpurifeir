import './Navbar.css'

function Navbar() {
  return (
    <div className='nav'>
        <div className='img_logo'><img src="https://waterjetpurifier.com/logo512.png" alt="" /></div>
        <div className='Menu'>
            <button className='btn'>Home</button>
            <button className='btn'>About Us</button>
            <button className='btn'>Contact</button>
            <div className='btn'>Products</div>
            <button className='btn'>Catalogue</button>
            <button className='btn'>Gallery</button>
        </div>
    </div>
  )
}

export default Navbar;