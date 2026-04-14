import React from 'react'
import Usercards from './Usercards'

function Test(  ) {
    const users = [
  {
    id: 1,
    name: "Hasnaa",
    age: 22,
    addresse: "Oulfa",
    phone: "0612345678"
  },
  {
    id: 2,
    name: "Yassine",
    age: 25,
    addresse: "Maarif",
    phone: "0623456789"
  },
  {
    id: 3,
    name: "Sara",
    age: 21,
    addresse: "Hay Hassani",
    phone: "0634567890"
  },
  {
    id: 4,
    name: "Omar",
    age: 28,
    addresse: "Ain Diab",
    phone: "0645678901"
  },
  {
    id: 5,
    name: "Imane",
    age: 23,
    addresse: "Sidi Maarouf",
    phone: "0656789012"
  }
];
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        USERS LIST
      </h1>

      <div className="flex flex-wrap justify-center">
        {users.map((user) => (
          <Usercards
            key={user.id}
            name={user.name}
            age={user.age}
            addresse={user.addresse}
            phone={user.phone}
          />
        ))}
      </div>
    </div>
  )
}

export default Test


