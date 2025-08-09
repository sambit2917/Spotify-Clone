import React from 'react'
import Songs from './Songs'

function Playlist(props) {
    // console.log(props.data)
  return (
    <div className='playlist'>
        <h1>{props.data.title}</h1>
        <div className="songlist">
        {
            props.data.title==="Top Artists"?props.data.songs.map((ele,i)=>{
                return(
                    <Songs data={[ele]} radius={"50%"}/>
                )
            }):
            props.data.songs.map((ele,i)=>{
                return(
                    <Songs data={[ele]} radius={0}/>
                )
            })
        }
        </div>

    </div>
  )
}

export default Playlist