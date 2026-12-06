
import {
    Bot,
    User,
    Copy,
    Check,
  } from "lucide-react";
  
  import { useState } from "react";
  
  function ChatMessage({ message }) {
    const isAssistant = message.role === "assistant";
    const [copied, setCopied] = useState(false);
  
    const copyMessage = async () => {
      try {
        await navigator.clipboard.writeText(message.content);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      } catch {
        setCopied(false);
      }
    };
  
    return (
      <div
        className={`message-row ${
          isAssistant ? "assistant-row" : "user-row"
        }`}
      >
        <div className="message-avatar">
          {isAssistant ? <Bot size={20} /> : <User size={19} />}
        </div>
  
        <div className="message-body">
          <div className="message-meta">
            <strong>
              {isAssistant ? "Sonali Assistant" : "You"}
            </strong>
            <span>{message.time}</span>
          </div>
  
          <div className="message-bubble">
            {message.content}
          </div>
  
          {isAssistant && (
            <button
              className="copy-button"
              onClick={copyMessage}
              title="Copy message"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy"}
            </button>
          )}
        </div>
      </div>
    );
  }
  
  export default ChatMessage;
  