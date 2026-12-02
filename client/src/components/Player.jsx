import '@videojs/react/video/skin.css';
import { VideoPlayer, VideoSkin, Video } from '@videojs/react/video';

const Player = ({selectedVideo}) => {
    return(
        <VideoPlayer>
            <VideoSkin style={{ width: '90%', aspectRatio: '16 / 9' }}>
                <Video src={selectedVideo} playsInline />
            </VideoSkin>
        </VideoPlayer>
    )
}

export default Player;