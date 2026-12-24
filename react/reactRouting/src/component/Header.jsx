

const Header = () => {
  return (
   
    <>
    <div className="w-full border bg-blue-600 p-3 flex justify-between items-center">
       <div className="text-3xl text-white font-extrabold">My  website  </div>
       <div className="flex gap-5">
        <button className="w-min border rounded py-2 bg-blue-600 h-over:bg-bule-800 text-white">
            Register
        </button>
          <button className="w-min border rounded py-2 bg-blue-600 h-over:bg-bule-800 text-white">
            Login
        </button>

       </div>

    </div>
    </>
  )
}

export default Header