import { useState, useEffect } from 'react'
import { ChatInput } from './components/ChatInput'
import  ChatMessages  from './components/ChatMessages';
import { Chatbot } from 'supersimpledev'

import './App.css'
      

function App(){
        const [chatMessages,setChatMessages] = useState([])

          useEffect(() => {
    Chatbot.addResponses({
      'goodbye': 'Goodbye. Have a great day!',
      'give me a unique id': function() {
        return `Sure! Here's a unique ID: ${crypto.randomUUID()}`;
      }
    });
  },[]);

  
        
      //   function sendMessage(){
          
      //     setChatMessages([
      //       ...chatMessages,{
      //         message:"hello there",
      //         sender: 'user',
      //         id:crypto.randomUUID()
      //       }
      //     ]);
      // }        
        return (
        <div className="app-container">    
          
          <ChatMessages
          chatMessages={chatMessages}
          setChatMessages={setChatMessages}
          
          />
          <ChatInput 
            chatMessages={chatMessages}
            setChatMessages={setChatMessages}
          />
         </div>
      );
      } 

export default App
