import React, { useEffect } from 'react'

function Child(data) {
    useEffect(()=>{
        console.log("child Components");
        
    })
  return (
    <div>Child</div>
  )
}
export default React.memo(Child);
