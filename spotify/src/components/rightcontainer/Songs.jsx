import React from 'react'

function Songs(props) {
    // console.log(props.data.name)
  return (
    <div className='song'>
       {
        props.data.map((ele)=>{
          return(
            <div className="songs">
                <img src={ele.image} alt="" style={{borderRadius:props.radius}}/>
                <br />
                <span>{ele.name}</span>
                <p>{ele.artist}</p>
            </div>
          )
        })
       }
       <i class="fa-solid fa-circle-play"></i>
    </div>
  )
}

export default Songs