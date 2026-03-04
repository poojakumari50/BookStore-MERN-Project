import React, { useEffect, useState } from 'react'
import Cards from './Cards'
//import list from '../../public/list.json'
import axios from "axios"
import {Link} from "react-router-dom"

function Course() {
  const [book, setBook] = useState([]);
  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get("http://localhost:4001/book");
        console.log(res.data);
        setBook(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    getBook();
  }, []);
  return (
    <>
    <div className={'max-w-screen-2xl container mx-auto md:px-20 px-4'} >
      <div className='mt-28 items-center justify-center text-center'>
      <h1 className='text-2xl md:text-4xl'>
        We're delighted to have you{" "}
        <span className='text-orange-600'> Here! :) </span> 
      </h1>
          <p className='mt-12'>
            Welcome to a place where learning never feels boring,
            curiosity is always encouraged,
            and every book you read takes you one step closer
            to the person you want to become.This is more than just a bookstore —
            it’s a space built for learners, dreamers, and doers
            who believe that consistent learning today
            creates unstoppable opportunities tomorrow.
          </p>

      <Link to="/">
      <button className='mt-6 bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-800 duration-300'>
        Back
      </button>
      </Link>

      </div>

      <div className='mt-12 grid grid-cols-1 md:grid-cols-3'>
        {
          book.map((item)=>(
          <Cards key={item.id} item={item} />
          ))
        }
      </div>
    </div>
    </>
  )
}

export default Course