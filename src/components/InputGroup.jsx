import React, { useState } from 'react'

export default function InputGroup( { handleSubmit } ) {
    const [task, setTask] = useState("")

    const submitForm = (event) => {
        event.preventDefault() //ไม่ให้รีเฟรชหน้า
        handleSubmit(task)
        setTask("") //เคลียร์ค่าใน input
    }
  return (
    // ใส่ฟังชั่น onSubmit ที่ form
    <form onSubmit={submitForm}>
        <div className='flex gap-2'>
            {/* setTask(e.target.value) --> ค่าล่าสุด */}
            <input type="text" className='text-sm h-10 border border-gray-200 px-3 w-full rounded' value={task} placeholder='Type something...' onChange={ (e) => setTask(e.target.value) }/>
            <button type='submit' className='bg-blue-500 text-white text-sm px-4 cursor-pointer'>Create</button>
        </div>
    </form>
  )
}
