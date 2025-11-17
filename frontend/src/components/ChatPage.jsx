import React, { useState, useEffect } from "react";
import ChatBar from "./ChatBar";
import ChatBody from "./ChatBody";
import ChatFooter from "./ChatFooter";

const ChatPage = ({ socket }) => {
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState("Himal"); // Replace with dynamic username if needed

  // Listen to incoming messages
  useEffect(() => {
    socket.on("messageResponse", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => socket.off("messageResponse");
  }, [socket]);

  // Emit newUser on mount
  useEffect(() => {
    socket.emit("newUser", { userName: username });
  }, [socket, username]);

  return (
    <div className="chat">
      <ChatBar socket={socket} />
      <div className="chat__main">
        <ChatBody messages={messages} />
        <ChatFooter socket={socket} username={username} />
      </div>
    </div>
  );
};

export default ChatPage;
