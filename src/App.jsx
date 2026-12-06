
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatHeader from "./components/ChatHeader";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";
import WelcomeScreen from "./components/WelcomeScreen";
import QuickActions from "./components/QuickActions";
import "./App.css";

const initialMessage = {
  id: 1,
  role: "assistant",
  content:
    "আসসালামু আলাইকুম! আমি Sonali Smart Finance Assistant। আপনাকে Sonali Bank-এর বিভিন্ন ব্যাংকিং সেবা, Loan, Deposit, EMI Calculation এবং Branch সম্পর্কিত তথ্য দিয়ে সাহায্য করতে পারি। আজ আপনাকে কীভাবে সাহায্য করতে পারি?",
  time: "Now",
};

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activeChat, setActiveChat] = useState("new");
  const [chatHistory, setChatHistory] = useState([]);

  const sendMessage = (text = input) => {
    const question = text.trim();

    if (!question || isTyping) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: question,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setIsTyping(true);

    if (activeChat === "new") {
      const newId = Date.now().toString();
      setActiveChat(newId);

      setChatHistory((prev) => [
        {
          id: newId,
          title:
            question.length > 28
              ? question.slice(0, 28) + "..."
              : question,
        },
        ...prev,
      ]);
    }

    // Temporary frontend response.
    // Later this section will call ASP.NET Core API.

    setTimeout(() => {
      const reply = getMockResponse(question);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: reply,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);

      setIsTyping(false);
    }, 1200);
  };

  const startNewChat = () => {
    setMessages([]);
    setInput("");
    setActiveChat("new");
    setIsTyping(false);
  };

  const openChat = (chat) => {
    setActiveChat(chat.id);
    setMessages([
      initialMessage,
      {
        id: Date.now(),
        role: "user",
        content: chat.title,
        time: "Earlier",
      },
    ]);
  };

  return (
    <div className="app-container">
      <Sidebar
        onNewChat={startNewChat}
        chatHistory={chatHistory}
        activeChat={activeChat}
        onOpenChat={openChat}
      />

      <main className="main-content">
        <ChatHeader />

        <div className="chat-content">
          {messages.length === 0 ? (
            <>
              <WelcomeScreen onSuggestionClick={sendMessage} />
              <QuickActions onActionClick={sendMessage} />
            </>
          ) : (
            <div className="messages-container">
              <div className="messages-list">
                {messages.map((message) => (
                  <ChatMessage
                    key={message.id}
                    message={message}
                  />
                ))}

                {isTyping && (
                  <div className="typing-indicator">
                    <div className="typing-avatar">S</div>
                    <div className="typing-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                    <span>Assistant is thinking...</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <ChatInput
          input={input}
          setInput={setInput}
          onSend={sendMessage}
          disabled={isTyping}
          onClear={() => setMessages([])}
          hasMessages={messages.length > 0}
        />

        <footer className="footer-note">
          Sonali Smart Finance Assistant • AI-powered banking support
          <br />
          Please verify important banking information with official
          Sonali Bank sources.
        </footer>
      </main>
    </div>
  );
}

// Temporary mock response function.
// This will be replaced with the real backend API.

function getMockResponse(question) {
  const q = question.toLowerCase();

  if (
    q.includes("loan") ||
    q.includes("emi") ||
    q.includes("ঋণ") ||
    q.includes("কিস্তি")
  ) {
    return "আপনি Loan এবং EMI সম্পর্কিত তথ্য জানতে চেয়েছেন। আমাদের Loan Assistant আপনাকে Loan Amount, Interest Rate এবং Duration অনুযায়ী EMI হিসাব করতে সাহায্য করতে পারবে। বাস্তব Loan Rate ও শর্ত Sonali Bank-এর অনুমোদিত তথ্য থেকে যাচাই করতে হবে।";
  }

  if (
    q.includes("deposit") ||
    q.includes("fdr") ||
    q.includes("আমানত") ||
    q.includes("জমা")
  ) {
    return "আপনি Deposit সম্পর্কিত তথ্য জানতে চেয়েছেন। Sonali Bank-এর Deposit Scheme, FDR এবং অন্যান্য আমানত সেবা সম্পর্কে জানতে পারেন। নির্দিষ্ট মুনাফার হার ও নিয়মের জন্য অনুমোদিত ব্যাংক তথ্য প্রয়োজন।";
  }

  if (
    q.includes("branch") ||
    q.includes("atm") ||
    q.includes("শাখা") ||
    q.includes("এটিএম")
  ) {
    return "আপনি Branch অথবা ATM Location জানতে চেয়েছেন। আমাদের Branch Locator এবং ATM Locator Feature ব্যবহার করে প্রয়োজনীয় Location খুঁজে পাওয়া যাবে।";
  }

  return "আপনার প্রশ্নের জন্য ধন্যবাদ! আমি Sonali Bank-এর Banking Services, Loan, Deposit, EMI, Branch এবং ATM সম্পর্কিত তথ্য দিয়ে সাহায্য করতে পারি। আরও নির্দিষ্টভাবে প্রশ্ন করুন।";
}

export default App;
