import React from 'react'
import Playlist from './Playlist'
import Footer from './Footer'

function RightHome() {
    const data=[
        {
            title:'Your Top Songs',
            songs:[
                {
                    name:'Qatal',
                    artist:'Guru Randhawa',
                    image:'https://i.scdn.co/image/ab67616d00001e02bd7e1592d75a9ad8d211debd'
                },
                {
                    name:'Jhol',
                    artist:'Maanu',
                    image:'https://i.scdn.co/image/ab67616d00001e0295c503f1de8a9c978dca2209'
                },
                {
                    name:'Minnalvala',
                    artist:'Jakes Bejoy',
                    image:'https://i.scdn.co/image/ab67616d00001e0253f2d998838adb02dda39391'
                },
                 {
                    name:'Courtside',
                    artist:'Karan Aujla',
                    image:'https://i.scdn.co/image/ab67616d00001e0215db3a0329a244d8b1c3049a'
                },
                 {
                    name:'2 Khatole',
                    artist:'Masoom Sharma',
                    image:'https://i.scdn.co/image/ab67616d00001e024e081a1db1702e9019d40a3b'
                }
                , {
                    name:'Supreme',
                    artist:'Subh',
                    image:'https://i.scdn.co/image/ab67616d00001e02caee3f6563eb76d2fa902561'
                }
            ]
        },
       
        {
            title:'Top Artists',
            songs:[
                {
                    name:'Pritam',
                    artist:'Artist ',
                    image:'https://i.scdn.co/image/ab67616100005174cb6926f44f620555ba444fca'
                },
                {
                    name:'Arjit Sigh',
                    artist:'Artist ',
                    image:'https://i.scdn.co/image/ab676161000051745ba2d75eb08a2d672f9b69b7'
                },
                {
                    name:'A.R.Rahman',
                    artist:'Artist ',
                    image:'https://i.scdn.co/image/ab67616100005174b19af0ea736c6228d6eb539c'
                },
                 {
                    name:'Sachin Jigar',
                    artist:'Artist ',
                    image:'https://i.scdn.co/image/ab67616100005174b69f6182a27407318b632a5f'
                },
                 {
                    name:'Vishal Shekhar',
                    artist:'Artist ',
                    image:'https://i.scdn.co/image/ab6761610000517490b6c3d093f9b02aad628eaf'
                },
                 {
                    name:'Anirudh Ravichander',
                    artist:'Artist ',
                    image:'https://i.scdn.co/image/ab676161000051740f0be2054fe9594026a6b843'
                }
            ]
        },
        {
            title:'Top Albums',
            songs:[
                {
                    name:'Aashiqui2',
                    artist:'Ankit Tiwari',
                    image:'https://i.scdn.co/image/ab67616d00001e026404721c1943d5069f0805f3'
                },
                {
                    name:'Yeh jawani hai',
                    artist:'Pritam',
                    image:'https://i.scdn.co/image/ab67616d00001e02707ea5b8023ac77d31756ed4'
                },
                {
                    name:'Young G.O.A.T ',
                    artist:'Cheema Y',
                    image:'https://i.scdn.co/image/ab67616d00001e02a5183fa4b99bcec1f506418d'
                },
                 {
                    name:'Raanjhan',
                    artist:'Chinmaya',
                    image:'https://i.scdn.co/image/ab67616d00001e02773c5f60bcb309ef8802e4ef'
                },
                 {
                    name:'Finding Her',
                    artist:'Kushagra',
                    image:'https://i.scdn.co/image/ab67616d00001e0283141000ee8ce3b893a0b425'
                },
                 {
                    name:'Jhol',
                    artist:'mannu',
                    image:'https://i.scdn.co/image/ab67616d00001e021344800458a38197bfc721f3'
                }
            ]
        },
        {
            title:'Popular radio',
            songs:[
                {
                    name:'radio 1',
                    artist:'Mithoon,pritam',
                    image:'https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/radio/artist/4YRxDV8wJFPHPTeXepOstw/en'
                },
                {
                    name:'radio2',
                    artist:'Arman mallik',
                    image:'https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/radio/artist/4fEkbug6kZzzJ8eYX6Kbbp/en'
                },
                {
                    name:'radio3',
                    artist:'Diljit',
                    image:'https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/radio/artist/2FKWNmZWDBZR4dE5KX4plR/en'
                },
                 {
                    name:'radio4',
                    artist:'A.R.Rahaman',
                    image:'https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/radio/artist/2ae6PxICSOZHvjqiCcgon8/en'
                },
                 {
                    name:'radio5',
                    artist:'Mukesh',
                    image:'https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/radio/artist/0GF4shudTAFv8ak9eWdd4Y/en'
                },
                 {
                    name:'radio6',
                    artist:'Sonu Nigam',
                    image:'https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/radio/artist/0oOet2f43PA68X5RxKobEy/en'
                }
            ]
        }
       
    ]
    // console.log(data)
    return (
        <div className='righthome' style={{ color: 'white' }}>
            {
                data.map((ele,i)=>{
                  return(
                    <Playlist data={ele}/>
                  )
                })
            }
            <Footer/>
        </div>
    )
}

export default RightHome