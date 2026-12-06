
import {
    Calculator,
    PiggyBank,
    MapPin,
    CreditCard,
  } from "lucide-react";
  
  const actions = [
    {
      title: "Calculate EMI",
      icon: Calculator,
      question: "How can I calculate my loan EMI?",
    },
    {
      title: "Deposit Return",
      icon: PiggyBank,
      question: "Tell me about deposit return calculation.",
    },
    {
      title: "Find a Branch",
      icon: MapPin,
      question: "How can I find a Sonali Bank branch?",
    },
    {
      title: "ATM Services",
      icon: CreditCard,
      question: "Tell me about ATM services.",
    },
  ];
  
  function QuickActions({ onActionClick }) {
    return (
      <div className="quick-actions">
        {actions.map((action) => {
          const Icon = action.icon;
  
          return (
            <button
              key={action.title}
              className="quick-action"
              onClick={() => onActionClick(action.question)}
            >
              <Icon size={17} />
              <span>{action.title}</span>
            </button>
          );
        })}
      </div>
    );
  }
  
  export default QuickActions;
  