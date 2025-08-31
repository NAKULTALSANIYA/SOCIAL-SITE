import React from 'react'

const Login = () => {
    return (
        <>
            <div className='w-full min-h-screen bg-zinc-900 text-white p-10'>
                <h3 className='text-3xl mb-5'>Login Account</h3>
                <form>
                <input type="text" placeholder='Email' className='px-3 py-2 rounded-md outline-none bg-transparent border-2 border-zinc-800' />
                <input type="text" placeholder='Password' className='px-3 py-2 rounded-md outline-none bg-transparent border-2 border-zinc-800' />
                <button className='px-5 py-2 rounded-md bg-blue-500 mt-5 cursor-pointer'>Login</button>
                </form>
            </div>
        </>
    )
}

export default Login