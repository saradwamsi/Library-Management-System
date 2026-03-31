import React, { useState } from 'react'
import '../assets/styles/cartitems.css'

const Cartitems = () => {
    let [cart , setCart] = useState([])
    let fetchcartitems = async()=>{
        let cartapi = await fetch(`http://localhost:4000/cartitems`)
        let arr = await cartapi.json()
        setCart(arr);
    }

    fetchcartitems()


    let deleteBook=(id)=>{
        let bool=window.confirm(`Do u want to delete this book`);
        bool
        ? fetch(`http://localhost:4000/cartitems/${id}`,{method: 'DELETE'})
        : alert('Book is not deleted')
      }
  return (
    <>
        <div className="cartitems">
            <h2>cart items</h2>

            <div>
                <table>
                    <tbody>
                        {
                            cart.map((elem , index)=>{
                                let {id ,title , thumbnailUrl , authors } = elem
                                return(
                                    <tr>
                                        <th>{index+1}.</th>
                                        <td>{title}</td>
                                        <td>
                                            <img src={thumbnailUrl} alt="" />
                                        </td>
                                        <td width={200}>{authors}</td>
                                        <td><button onClick={()=>deleteBook(id)}>delete</button></td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
        </div>
    </>
  )
}

export default Cartitems