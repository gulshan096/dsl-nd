import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const VideoSection = () => {

    const videoRef = useRef()
    const [isPlay, setIsPlay] = useState(false)

    const handleVideo = () => {
        if (!isPlay) {
            videoRef.current.play()
            setIsPlay(true)
        } else {
            videoRef.current.pause()
            setIsPlay(false)

        }
    }

    return (
        <section className=" gradient-1 d-flex justify-content-center position-relative"  onClick={handleVideo}>
            <video className='container' ref={videoRef}  poster='assets/img/divine/logo1.jpg'>
                <source src='/assets/img/divine/dsl-video.mp4' />
            </video>

         {!isPlay && <span className='position-absolute play_icon cp' onClick={handleVideo}>
                <img src="assets/img/divine/play.svg" alt="" srcset="" />
            </span>}
        </section>
    )
}

export default VideoSection