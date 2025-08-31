import React from 'react'

const Profile = () => {
    return (
        <>
            <div className='w-full min-h-screen bg-zinc-900 text-white p-10'>
                <div className='flex justify-end'>
                <h3 className='bg-red-500 rounded-md px-3 py-2 text-sm mb-5 inline-block cursor-pointer'>Logout</h3>
                </div>
                <h3 className='text-3xl'><span className='font-light'>Hello,</span></h3>
                <h5 className='mb-5'>you can create a new post.</h5>
                <form>
                    <textarea placeholder='What is on your mind?' className='w-1/3 h-40 p-3 rounded-md outline-none bg-transparent border-2 border-zinc-800 resize-none'>
                    </textarea>
                    <button className='px-3 py-2 bg-blue-500 text-sm block rounded-md mt-2 w-40'>Create New Post</button>
                </form>
                <div className='mt-20 posts'>
                    <h3 className='text-zinc-400'>Your Posts.</h3>
                    <div className='postcontaniner'>
                        <div className='post w-1/3 p-5 border-2 border-zinc-800 rounded-md my-5'>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Profile