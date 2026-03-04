import React from 'react'

function Cards({ item }) {
    return (
        <>
            <div className='max-w-screen-2xl container mx-auto md:px-20 px-4'>
                <div className="card  bg-orange-100 w-96 h-92 shadow-xl mt-10 mb-10 hover:scale-105 duration-100 dark:bg-slate-900 dark:text-white dark:border">
                    <figure>
                        <img src={item.image} alt="Book"/>
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">
                            {item.title}
                            <div className="badge badge-secondary bg-orange-600">{item.category}</div>
                        </h2>
                        <p>{item.name}</p>
                        <div className="card-actions  flex justify-between">
                            <div className="badge badge-outline cursor-pointer px-3 py-4 rounded-2xl">₹ {item.price}</div>
                            <div className="badge badge-outline text-white bg-orange-600 hover:bg-orange-300 duration-200 cursor-pointer px-3 py-4 rounded-2xl">Read Now</div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Cards