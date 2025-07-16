import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const AuthLayout = () => {
  const isAuthinticated=false
  return (<>
    { isAuthinticated? (
      <Navigate to="/"/>
    ):
    <>
    <section className='flex flex-1 justify-center items-center flex-col py-10'>
      <Outlet/>
    </section>
    <img src="/assets/images/side-img.svg"
    alt="logo"
    className='h-screen  hideen xl-block w-1/2 object-cover bg-no-repeat'
    />
    </>
}
</>
  )
}

export default AuthLayout  