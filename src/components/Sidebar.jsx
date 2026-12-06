
import {
    Plus,
    MessageSquare,
    Landmark,
    Wallet,
    MapPin,
    Settings,
    ShieldCheck,
    ChevronLeft,
    Menu,
    X,
  } from "lucide-react";
  
  import { useState } from "react";
  
  function Sidebar({
    onNewChat,
    chatHistory,
    activeChat,
    onOpenChat,
  }) {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
  
    const handleNewChat = () => {
      onNewChat();
      setMobileOpen(false);
    };
  
    return (
      <>
        <button
          className="mobile-menu-button"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={22} />
        </button>
  
        {mobileOpen && (
          <div
            className="mobile-overlay"
            onClick={() => setMobileOpen(false)}
          />
        )}
  
        <aside
          className={`sidebar ${
            collapsed ? "collapsed" : ""
          } ${mobileOpen ? "mobile-open" : ""}`}
        >
          <div className="sidebar-brand">
            <div className="brand-icon">
              <Landmark size={25} />
            </div>
  
            {!collapsed && (
              <div className="brand-text">
                <h2>SONALI</h2>
                <span>SMART FINANCE</span>
              </div>
            )}
  
            <button
              className="collapse-button"
              onClick={() => {
                if (window.innerWidth <= 768) {
                  setMobileOpen(false);
                } else {
                  setCollapsed(!collapsed);
                }
              }}
            >
              {mobileOpen ? (
                <X size={18} />
              ) : (
                <ChevronLeft size={18} />
              )}
            </button>
          </div>
  
          <button
            className="new-chat-button"
            onClick={handleNewChat}
          >
            <Plus size={19} />
            {!collapsed && <span>New Conversation</span>}
          </button>
  
          <div className="sidebar-section">
            {!collapsed && (
              <p className="sidebar-label">WORKSPACE</p>
            )}
  
            <button
              className="sidebar-link active"
              onClick={handleNewChat}
            >
              <MessageSquare size={19} />
              {!collapsed && <span>AI Assistant</span>}
            </button>
  
            <button className="sidebar-link">
              <Landmark size={19} />
              {!collapsed && <span>Banking Services</span>}
            </button>
  
            <button className="sidebar-link">
              <Wallet size={19} />
              {!collapsed && <span>Loan & Deposit</span>}
            </button>
  
            <button className="sidebar-link">
              <MapPin size={19} />
              {!collapsed && <span>Branch & ATM</span>}
            </button>
          </div>
  
          <div className="history-section">
            {!collapsed && (
              <p className="sidebar-label">RECENT CHATS</p>
            )}
  
            {!collapsed && chatHistory.map((chat) => (
              <button
                key={chat.id}
                className={`history-item ${
                  activeChat === chat.id ? "selected" : ""
                }`}
                onClick={() => {
                  onOpenChat(chat);
                  setMobileOpen(false);
                }}
                title={chat.title}
              >
                <MessageSquare size={15} />
                <span>{chat.title}</span>
              </button>
            ))}
          </div>
  
          <div className="sidebar-bottom">
            <button className="sidebar-link">
              <Settings size={19} />
              {!collapsed && <span>Settings</span>}
            </button>
  
            <div className="security-card">
              <ShieldCheck size={20} />
              {!collapsed && (
                <div>
                  <strong>Secure Assistant</strong>
                  <span>Local AI Environment</span>
                </div>
              )}
            </div>
  
            <div className="sidebar-profile">
              <div className="profile-avatar">U</div>
              {!collapsed && (
                <div className="profile-details">
                  <strong>Guest User</strong>
                  <span>Personal Assistant</span>
                </div>
              )}
            </div>
          </div>
        </aside>
      </>
    );
  }
  
  export default Sidebar;
  