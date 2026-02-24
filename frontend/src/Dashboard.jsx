import React, { useState, useRef, useEffect } from "react";

const Dashboard = () => {

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const chatEndRef = useRef(null);

  // auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage() {

    if (!input.trim()) return;

    const userMsg = {
      role: "user",
      text: input
    };

    setMessages(prev => [...prev, userMsg]);

    setInput("");

    const res = await fetch("http://localhost:5000/chat", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        message: input
      })

    });

    const data = await res.json();

    const botMsg = {
      role: "bot",
      text: data.reply
    };

    setMessages(prev => [...prev, botMsg]);

  }

  return (

    <div className="flex h-screen bg-[#0f172a] text-white">

      {/* Sidebar */}
      <div className="w-64 bg-[#020617] border-r border-gray-800 p-5">

        <h1 className="text-xl font-bold mb-6">
          Code Mentor AI
        </h1>

        <div className="space-y-2">

          <div className="bg-blue-600 p-2 rounded cursor-pointer">
            Dashboard
          </div>

          <div className="text-gray-400 cursor-pointer">
            History
          </div>

        </div>

      </div>

      {/* Main Chat */}
      <div className="flex-1 flex flex-col">

        {/* Header */}
        <div className="border-b border-gray-800 p-4 text-xl font-semibold">
          Coding Instructor AI
        </div>

        {/* Chat area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">

          {messages.map((msg, index) => (

  <div
    key={index}
    className={`flex ${
      msg.role === "user"
        ? "justify-end"
        : "justify-start"
    }`}
  >

    <div
      className={`max-w-[60%] p-3 rounded-xl whitespace-pre-wrap ${
        msg.role === "user"
          ? "bg-blue-600 text-white"
          : "bg-gray-800 text-gray-200"
      }`}
    >

      {msg.role === "bot" ? (
        <div className="prose prose-invert max-w-none">
          {msg.text}
        </div>
      ) : (
        msg.text
      )}

    </div>

  </div>

))}

          <div ref={chatEndRef}></div>

        </div>

        {/* Input */}
        <div className="border-t border-gray-800 p-4 flex gap-3">

          <input

            value={input}

            onChange={(e) =>
              setInput(e.target.value)
            }

            onKeyDown={(e) =>
              e.key === "Enter" && sendMessage()
            }

            placeholder="Ask any DSA question..."

            className="flex-1 bg-[#020617] border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"

          />

          <button

            onClick={sendMessage}

            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg"

          >
            Send

          </button>

        </div>

      </div>

    </div>

  );

};

export default Dashboard;