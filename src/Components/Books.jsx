import React , {useState} from 'react'
import '../assets/styles/books.css'
import { useNavigate } from 'react-router-dom'

const Books = () => {
  let [books , setBooks] = useState([])
  let navigate=useNavigate()

  let fetchBooksApi= async ()=>{
    let apiData= await fetch('http://localhost:4000/books')
    let jsonData= await apiData.json()
    setBooks(jsonData);
  }
  fetchBooksApi()
  // console.log(books);

  let deleteBook=(id)=>{
    let bool=window.confirm(`Do u want to delete this book`);
    bool
    ? fetch(`http://localhost:4000/books/${id}`,{method: 'DELETE'})
    : alert('Book is not deleted')
  }

  let readbook=(id)=>{
    // alert(id)
    navigate(`/portal/readbook/${id}`)


  }
  let addtoCart=(book)=>{
    let cartbool= window.confirm("do u want to add this to cart")
    if (cartbool){
      fetch(`http://localhost:4000/cartitems`,{ 
        method: 'POST' ,
        headers : {'Content-type' : 'application/json'},
        body : JSON.stringify(book)
      })
    }
    else{
      alert("book is not added")
    }
  }




  return (
    <>
      <div className="books">
        <h2>Books Data</h2>
        <div className="container">
          {
            books.map((elem)=>{
              let {id , title , thumbnailUrl , authors , categories} =elem
              return(
                <>
                  <div className="card">
                    <div className="image">
                      <img src={thumbnailUrl} alt="" />
                    </div>
                    <div className="title">{title}</div>
                    <div className="authors"><b>author:</b>{authors}</div>
                    <div className="categories"><b>categories: </b>{categories}</div>
                    <div className="dlt">
                      
                      <button onClick={()=>deleteBook(id)}>Delete</button>
                      <button onClick={()=> readbook(id)}>
                        ReadBook
                      </button>
                      
                    </div>
                    <button className='cart' onClick={()=> addtoCart(elem)}>
                        Add to cart
                      </button>

                  </div>
                </>
              )
            })
          }

        </div>
      </div>
    </>
  )
}

export default Books