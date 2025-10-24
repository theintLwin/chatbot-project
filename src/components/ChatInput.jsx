import { useState } from 'react'
import { Chatbot } from 'supersimpledev'
import dayjs from 'dayjs';
import './ChatInput.css'

export function ChatInput({chatMessages,setChatMessages }){
        const [isLoading, setIsLoading]= useState(false);
        const [inputText, setInputText] = useState('');
        
        function saveInputText(event){
        setInputText(event.target.value)   
        }

        async function sendMessage(){
          
          if(isLoading || inputText == '' ) return '';
          setIsLoading(true)         
          const newChatMessages = [
            ...chatMessages,{
              message:inputText,
              sender: 'user',
              id:crypto.randomUUID(),
              time: dayjs().valueOf()
            },{
              message: <img src="https://supersimple.dev/images/loading-spinner.gif"
              className="loading-img" />,
              sender: 'robot',
              id: 'loading-id',
              time: dayjs().valueOf()
            }
          ]
          setChatMessages(newChatMessages);
          const response = await Chatbot.getResponseAsync(inputText);
          const updatedMessages = newChatMessages.filter((msg)=>{
            return msg.id != 'loading-id';
          })
          updatedMessages.push({
            message:response,
            sender: 'robot',
            id:crypto.randomUUID(),
            time: dayjs().valueOf()
          })
          setChatMessages(updatedMessages);
          //console.log(response)
          setIsLoading(false)
          setInputText('')

        }
        function sendMessageByEnter(event){
          if(event.key==='Enter'){
            sendMessage();
          }
          if(event.key==='Escape' || event.key==='Esc'){
            setInputText('');
          }
          //console.log(event.key)
        }
        return (
            <div className="chat-input-container">
                <input type="text" placeholder="Send a message to chatbot" size="30" 
                  onChange={saveInputText}
                  onKeyDown={sendMessageByEnter}
                  value={ inputText }
                  className="chat-input"
                />
                <button 
                onClick={sendMessage}
                className = "send-button"
                >Send</button>
            </div>
        );
      }