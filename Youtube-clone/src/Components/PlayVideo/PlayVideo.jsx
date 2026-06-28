import React from 'react'
import './PlayVideo.css'
import video1 from '../../assets/video.mp4'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import dharshini from '../../assets/dharshini.jpg'
import profile_icon from '../../assets/profile_icon.avif'

const PlayVideo = () => {
  return (
    <div className='play-video'>
<video src={video1} controls autoPlay muted></video>
<h3>Value Yourself</h3>
<div className="play-video-info">
    <p>10k Views & bull; 3days ago</p>

<div>
    <span><img src={like} alt="" />2k</span>
    <span><img src={dislike} alt="" />5</span>
    <span><img src={share} alt="" />Share</span>
    <span><img src={save} alt="" />Save</span> 
</div>
</div>
<hr />
<div className="publisher">
    <img src={dharshini} alt="" />
    <div>
        <p>Explored</p>
<span>25k Subscriber</span>
    </div>
    <button>Subscribe</button>
</div>
<div className="description">
    <p>This channel helps you to explored the world and value Yourself </p>
    <p>Subscribe Explored for watch world in your hand</p>
    <hr />
    <h4>100 Comments</h4>
    <div className="comment">
        <img src={profile_icon} alt="" />
        <div>
            <h3> Dharshini <span>2 day ago</span>  </h3>
            <p>Nice ❤️</p>
            <div className="comment-action">
                <img src={like} alt="" />
                <span>300</span>
                <img src={dislike} alt="" />
                
            </div>
        </div>
    </div>
     <div className="comment">
        <img src={profile_icon} alt="" />
        <div>
            <h3> Dharshini <span>2 day ago</span>  </h3>
            <p>Nice ❤️</p>
            <div className="comment-action">
                <img src={like} alt="" />
                <span>300</span>
                <img src={dislike} alt="" />
                
            </div>
        </div>
    </div>
     <div className="comment">
        <img src={profile_icon} alt="" />
        <div>
            <h3> Dharshini <span>2 day ago</span>  </h3>
            <p>Nice ❤️</p>
            <div className="comment-action">
                <img src={like} alt="" />
                <span>300</span>
                <img src={dislike} alt="" />
                
            </div>
        </div>
    </div>
</div>
    </div>
  )
}

export default PlayVideo