
import { ShieldCheck, Circle } from "lucide-react";

function ChatHeader() {
  return (
    <header className="chat-header">
      <div className="header-left">
        <div>
          <h3>Sonali Smart Finance Assistant</h3>
          <p>Your intelligent banking companion</p>
        </div>
      </div>

      <div className="header-right">
        <div className="status-indicator">
          <Circle size={8} fill="currentColor" />
          <span>Local Prototype</span>
        </div>

        <div className="header-security">
          <ShieldCheck size={17} />
          <span>Secure Session</span>
        </div>
      </div>
    </header>
  );
}

export default ChatHeader;
