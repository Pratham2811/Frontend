import React, { useState } from 'react'
import{Button} from "../../../@/components/ui/button"


const SignInForm = () => {
  const [valueget,setValueget]=useState("Hi sakshi")
  const change="Hiii Madane"
  const handleclick=()=>{
    setValueget(change)
    console.log(valueget);
    
  }
  return (<>
    <Button className='cursor-pointer' onClick={handleclick}>Click me</Button>
    {valueget}
    </>
  )
}

export default SignInForm