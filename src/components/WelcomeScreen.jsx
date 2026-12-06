
import {
    Sparkles,
    ArrowRight,
    Landmark,
  } from "lucide-react";
  
  const suggestions = [
    {
      title: "Loan & EMI",
      description: "Loan এবং monthly installment সম্পর্কে জানুন",
      question: "আমি কীভাবে Loan EMI হিসাব করতে পারি?",
      icon: "loan",
    },
    {
      title: "Deposit Schemes",
      description: "FDR এবং Deposit সম্পর্কিত তথ্য জানুন",
      question: "Sonali Bank-এর FDR সম্পর্কে জানতে চাই",
      icon: "deposit",
    },
    {
      title: "Branch Locator",
      description: "আপনার প্রয়োজনীয় ব্যাংক শাখা খুঁজুন",
      question: "Sonali Bank-এর Branch সম্পর্কে জানতে চাই",
      icon: "branch",
    },
    {
      title: "ATM Services",
      description: "ATM সেবা সম্পর্কে বিস্তারিত জানুন",
      question: "ATM Services সম্পর্কে জানতে চাই",
      icon: "atm",
    },
  ];
  
  function WelcomeScreen({ onSuggestionClick }) {
    return (
      <div className="welcome-container">
        <div className="welcome-icon">
          <Landmark size={32} />
          <div className="sparkle">
            <Sparkles size={17} />
          </div>
        </div>
  
        <span className="welcome-eyebrow">
          YOUR DIGITAL BANKING ASSISTANT
        </span>
  
        <h1>
          Banking made
          <br />
          <span>smarter & simpler.</span>
        </h1>
  
        <p className="welcome-description">
          Welcome to Sonali Smart Finance Assistant.
          Ask questions about banking services, loans,
          deposits and more. I am here to help you.
        </p>
  
        <div className="suggestion-heading">
          <span>EXPLORE BANKING SERVICES</span>
          <Sparkles size={15} />
        </div>
  
        <div className="suggestion-grid">
          {suggestions.map((item) => (
            <button
              className="suggestion-card"
              key={item.title}
              onClick={() => onSuggestionClick(item.question)}
            >
              <div className={`suggestion-icon ${item.icon}`}>
                {item.icon === "loan" && "৳"}
                {item.icon === "deposit" && "↗"}
                {item.icon === "branch" && "⌖"}
                {item.icon === "atm" && "▣"}
              </div>
  
              <div className="suggestion-text">
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </div>
  
              <ArrowRight size={17} className="suggestion-arrow" />
            </button>
          ))}
        </div>
      </div>
    );
  }
  
  export default WelcomeScreen;
  