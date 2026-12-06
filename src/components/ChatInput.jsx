
import {
    Send,
    Paperclip,
    Trash2,
  } from "lucide-react";
  
  function ChatInput({
    input,
    setInput,
    onSend,
    disabled,
    onClear,
    hasMessages,
  }) {
    const handleSubmit = (e) => {
      e.preventDefault();
  
      if (!input.trim() || disabled) return;
  
      onSend();
    };
  
    return (
      <div className="input-section">
        <div className="input-wrapper">
          <form onSubmit={handleSubmit} className="chat-input-form">
            <button
              type="button"
              className="attachment-button"
              title="Document upload - Coming soon"
              disabled
            >
              <Paperclip size={19} />
            </button>
  
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about Sonali Bank..."
              disabled={disabled}
            />
  
            <button
              type="submit"
              className="send-button"
              disabled={!input.trim() || disabled}
              title="Send message"
            >
              <Send size={18} />
            </button>
          </form>
  
          <div className="input-bottom">
            <span>Press Enter to send</span>
  
            {hasMessages && (
              <button onClick={onClear} className="clear-button">
                <Trash2 size={14} />
                Clear conversation
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
  
  export default ChatInput;
  