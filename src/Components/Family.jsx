import React from 'react'

function Family({item}) {
    return (
        <>
            <div className="border border-gray-200 rounded shadow-lg  p-4">
                <div className="flex justify-center">
                    <img src={item.img} alt="Family member image" className='w-24 h-24 rounded-full mb-6' />
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-3">{item.name}</h3>
                    <div className="flex items-center gap-2">
                        <strong>Age:</strong>
                        <p>{item.age}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <strong>Nationality:</strong>
                        <p>{item.nationality}</p>
                    </div>
                    <div className="flex items-center gap-2 break-all">
                        <strong>Email:</strong>
                        <p>{item.email}</p>
                    </div>
                    <div className="flex items-center gap-2 break-all">
                        <strong>Phone:</strong>
                        <p>{item.phone}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <strong>Profession:</strong>
                        <p>{item.profession}</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Family;