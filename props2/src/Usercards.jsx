import React from 'react'

function Usercards({ name, age, addresse, phone }) {
  return (
    
      <div className="bg-white shadow-md rounded-2xl p-5 m-3 w-72 hover:shadow-xl transition">
      
      <h2 className="text-xl font-bold text-gray-800 mb-2">
        {name}
      </h2>

      <p className="text-gray-600">
        <span className="font-semibold">Age:</span> {age}
      </p>

      <p className="text-gray-600">
        <span className="font-semibold">Address:</span> {addresse}
      </p>

      <p className="text-gray-600 mb-3">
        <span className="font-semibold">Phone:</span> {phone}
      </p>

      <button className="w-full bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition">
        Contact
      </button>
    </div>
   
  )
}

export default Usercards

