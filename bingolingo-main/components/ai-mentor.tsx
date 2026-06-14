"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"

interface Message {
  id: number
  sender: "user" | "ai"
  text: string
  isCode?: boolean
}

export function AIMentor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "ai",
      text: "Hello! I'm your AI Tech Mentor. You can ask me anything about Python, AI, Web Dev, or any technical topic. Need help debugging some code or understanding a concept?",
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const handleSend = () => {
    if (!input.trim()) return

    const newUserMsg: Message = {
      id: Date.now(),
      sender: "user",
      text: input,
    }

    setMessages((prev) => [...prev, newUserMsg])
    setInput("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: Date.now() + 1,
        sender: "ai",
        text: "That's a great question! In Python, you can achieve that using a list comprehension. Here is an example:\n\n```python\nsquares = [x**2 for x in range(10)]\nprint(squares)\n```\n\nLet me know if you want me to explain how it works!",
        isCode: true
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">AI Mentor</h2>
        <p className="text-muted-foreground">Your personal senior engineering tutor. Available 24/7.</p>
      </div>

      <div className="flex-1 border bg-card rounded-xl flex flex-col overflow-hidden shadow-sm">
        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`flex gap-4 max-w-[85%] ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}>
                <div className="w-8 h-8 rounded bg-muted border flex-shrink-0 flex items-center justify-center text-sm shadow-sm">
                  {msg.sender === "user" ? "U" : "AI"}
                </div>
                
                <div className={`p-4 rounded-xl shadow-sm text-sm ${
                  msg.sender === "user" 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-muted/50 border text-foreground"
                }`}>
                  {msg.isCode ? (
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      <p className="mb-3 whitespace-pre-wrap">{msg.text.split("```")[0]}</p>
                      {msg.text.includes("```") && (
                        <pre className="bg-[#0d1117] border border-[#30363d] rounded-md p-4 overflow-x-auto text-[#e6edf3] font-mono text-xs shadow-inner">
                          <code>{msg.text.split("```")[1].replace(/^python\n/, "")}</code>
                        </pre>
                      )}
                      {msg.text.split("```")[2] && (
                        <p className="mt-3 whitespace-pre-wrap">{msg.text.split("```")[2]}</p>
                      )}
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex gap-4 max-w-[85%]">
                <div className="w-8 h-8 rounded bg-muted border flex-shrink-0 flex items-center justify-center text-sm shadow-sm">
                  AI
                </div>
                <div className="bg-muted/50 border p-4 rounded-xl shadow-sm flex items-center gap-1.5 h-12">
                  <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-pulse"></span>
                  <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }}></span>
                  <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }}></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t bg-background">
          <div className="flex bg-muted/30 border rounded-lg overflow-hidden focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-shadow">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message AI Mentor..."
              className="flex-1 bg-transparent p-3 outline-none resize-none min-h-[50px] max-h-[150px] text-sm"
              rows={1}
            />
            <div className="p-2 flex items-end">
              <Button 
                onClick={handleSend}
                disabled={!input.trim()}
                size="sm"
              >
                Send
              </Button>
            </div>
          </div>
          <p className="text-[11px] text-muted-foreground mt-2 text-center">AI Mentor can make mistakes. Verify critical logic and code.</p>
        </div>
      </div>
    </div>
  )
}
