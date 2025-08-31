import React from 'react'

const Register = () => {
    return (
        <>
            <div className='w-full min-h-screen bg-zinc-900 text-white p-10'>
                <h3 className='text-3xl mb-5'>Create Account</h3>
                <form>
                    <input type="text" placeholder='Username' className='px-3 py-2 rounded-md outline-none bg-transparent border-2 border-zinc-800' />
                    <input type="text" placeholder='Name' className='px-3 py-2 rounded-md outline-none bg-transparent border-2 border-zinc-800' />
                    <input type="email" placeholder='Email' className='px-3 py-2 rounded-md outline-none bg-transparent border-2 border-zinc-800' />
                    <input type="number" placeholder='Age' className='px-3 py-2 rounded-md outline-none bg-transparent border-2 border-zinc-800' />
                    <input type="password" placeholder='Password' className='px-3 py-2 rounded-md outline-none bg-transparent border-2 border-zinc-800' />
                    <button className='px-5 py-2 rounded-md bg-blue-500 mt-5 cursor-pointer'>Create Account</button>
                </form>
            </div>
        </>
    )
}

export default Register