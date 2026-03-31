import React, { useRef } from 'react'
import '../assets/styles/addbooks.css'

const AddBooks = () => {

  let formData=useRef()
  let handleSubmit=(e)=>{
    e.preventDefault()

    let newBook={
      title : formData.current[0].value,
      thumbnailUrl : formData.current[1].value,
      authors: [formData.current[2].value],
      categories: [formData.current[3].value]
    }
    // console.log(newBook)
    fetch('http://localhost:4000/books',{
      method : 'POST',
      'content-type': 'application/json',
      body : JSON.stringify(newBook)
    })
  }
  return (
    <>
        <div className="addbooks">
            <h2>Add Books</h2>
            <div className="formbox">
                <form ref={formData} onSubmit={handleSubmit}>
                    <input type="text" placeholder='Enter Title' />
                    <input type="text" placeholder='Enter Imageurl'/>
                    <input type="text" placeholder='Enter Author'/>
                    <input type="text" placeholder='Enter Categories'/>

                    <button>Add Books</button>
                </form>
            </div>
        </div>
    </>
  )
}

export default AddBooks