import React, { use, useEffect, useState } from 'react'
import axios from 'axios'
let printImg = <h3>Loading...</h3>

function App() {

  const [userdata, setuserdata] = useState([])
const [index, setindex] = useState(1)
  const Getdata = async () => {

    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=8`)
    setuserdata(response.data)



  }
  useEffect(function () {
    Getdata()
  }, [index])
  if (userdata.length > 0) {
    printImg = userdata.map(function (elem, idx) {
      return <div key={idx} className="imagediv">
        <img className='img-tag' src={elem.download_url} alt="" />
        <h1>{elem.author}</h1>

      </div>
    })
  }

  return (
  <div >
    <h3 className='index-tag'>{index}</h3>
    <div className="container">
    {printImg}
    </div>
    <div className="buttons">
      <button
      onClick={()=>{
        if(index>1){
          setindex(index-1)
          setuserdata([])
        }
      }}
       className='previous'>
      Prev 
    </button>

<button 
onClick={()=>{
  setindex(index+1)
  setuserdata([])
}}
className='previous'>
      Next
    </button>
    </div>
  </div>


  )
}

export default App