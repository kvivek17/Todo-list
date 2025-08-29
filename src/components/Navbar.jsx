
const Navbar = () => {
  return (
<nav className="flex justify-between bg-purple-900 text-white py-2">
    <div className="logo">
        <span className="font-bold text-xl mx-10 ">Itask</span>
    </div>
    <ul className="flex  gap-8 mx-10">
        <li className="hover:font-bold cursor-pointer transition-all">home</li>
        <li className="hover:font-bold cursor-pointer transition-all">your task</li>
    </ul> 


</nav>
  )
}

export default Navbar
