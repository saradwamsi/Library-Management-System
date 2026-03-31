import React, { useRef } from 'react'
import '../assets/styles/landingpage.css'
import { useNavigate } from 'react-router-dom'

const Landingpage = () => {
  let formdata=useRef()
  let navigate=useNavigate()


  let handlelogin=(e)=>{
    e.preventDefault()
    let emailfield=formdata.current[0]
    let pswdfield=formdata.current[1]

    let credentials = {
      email : 'admin@gmail.com',
      password : 'admin123'

    }
    let {email,password} = credentials
    let emailbool=emailfield.value ===email
    let pswdbool=pswdfield.value ===password

    if(emailbool && pswdbool){

      navigate('/portal')
    }
    else{
      let errborder='solid 2px red'
      emailfield.style.border=errborder
      pswdfield.style.border=errborder
    }
  }
  return (
    <>
      <div className="landingpage">
        <div className="container">
          <form ref={formdata} onSubmit={handlelogin}>
            <h1>Sign in</h1>
            <input type="email" placeholder='enter email address'/>
            <input type="password" placeholder='enter password' />
            <button>Login</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default Landingpage