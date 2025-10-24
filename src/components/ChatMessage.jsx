import UserImageProfile from '../assets/user.png'
import RobotImageProfile from '../assets/robot.png'
import MyPhoto from '../assets/MyPhoto.jpg'
import dayjs from 'dayjs';
import './ChatMessage.css'

export function ChatMessage({message,sender,time}){
        //console.log(UserImageProfile)
        return (
            <div className = {
              sender==="user"
              ? 'chat-message-user'
              :'chat-message-robot'
            }>
                { sender === 'robot' && 
                <img src={RobotImageProfile}
                  className="chat-message-profile"
                  alt=""/> }
                <div className="chat-message-text">
                  {message}
                  {time && (
                      <div className='chat-message-time'>
                        {dayjs(time).format('h:mm a')}
                      </div>
                )}
                </div>
                
                { sender ===  'user' && 
                <img src={MyPhoto} 
                className="chat-message-profile"
                alt=""/> }
            </div>
    );        
      }