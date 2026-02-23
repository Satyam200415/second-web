import React from 'react'
import { useSearchParams } from 'react-router-dom'

function Contact() {
  const [searchParams,setSearchParams]=useSearchParams()
  useSearchParams()
  return (
    <div>
      <p>Name :{searchParams.get("name" )}</p>
      <p>Last Name :{searchParams.get("Lastname" )}</p>

      <button className='btn btn-danger m-3' 
      onClick={()=>setSearchParams({email:"satyam20ime@gmail.com"})}>set search </button>
    </div>
  )
}

export default Contact