import React from 'react'
import { useState } from 'react';

const DateTimeComp = () => {
  const [DateTime, setDateTime] = useState("");
  const interval = setInterval(() => {
    const now = new Date();
    const formattedDate = now.toLocaleDateString();
    const formattedTime = now.toLocaleTimeString();
    setDateTime(`${formattedDate}-${formattedTime}`);
  }, 1000);

  return (<>
      
          <h2 className="">{DateTime}</h2>
        
  
  </>
   
  )
}

export default DateTimeComp