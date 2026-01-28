import React, { useContext } from 'react'
import { UserContext } from '../context/userContext'

const Profile = () => {
const{user}=useContext(UserContext)
console.log(user);

 if(!user) return(<><h1>login guys</h1></>)
    return(
        <>
        {user.email}
        </>
    )
}

export default Profile