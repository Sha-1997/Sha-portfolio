
import { useEffect, useState } from "react";
import {
  Search,
  Mail,
  MailOpen,
  Trash2,
  X,
  MessageSquare,
  Clock,
  RefreshCw,
} from "lucide-react";

import api from "../../lib/api";
import "./Messages.css";

function Messages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [error, setError] = useState("");

  const fetchMessages = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/messages");

      const records = Array.isArray(response.data)
        ? response.data
        : response.data.data || [];

      setMessages(records);
    } catch (err) {
      console.error("Fetch messages error:", err);
      setError(
        err.response?.data?.message || "Failed to load messages"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleStatus = async (message) => {
    try {
      const response = await api.patch(
        `/messages/${message.id}/status`,
        { isRead: !message.isRead }
      );

      setMessages((prev) =>
        prev.map((item) =>
          item.id === message.id ? response.data.data : item
        )
      );

      if (selectedMessage?.id === message.id) {
        setSelectedMessage(response.data.data);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update message");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) {
      return;
    }

    try {
      await api.delete(`/messages/${id}`);

      setMessages((prev) => prev.filter((item) => item.id !== id));

      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete message");
    }
  };

  const filteredMessages = messages.filter((item) => {
    const matchesSearch = [
      item.name,
      item.email,
      item.subject,
      item.message,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "unread" && !item.isRead) ||
      (filter === "read" && item.isRead);

    return matchesSearch && matchesFilter;
  });

  const unreadCount = messages.filter((item) => !item.isRead).length;
  const readCount = messages.filter((item) => item.isRead).length;

  const formatDate = (date) =>
    new Date(date).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="messages-page">
      <div className="messages-header">
        <div>
          <h1>Messages</h1>
          <p>Manage enquiries received from your portfolio.</p>
        </div>

        <button
          className="messages-refresh"
          onClick={fetchMessages}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="messages-stats">
        <div className="message-stat-card">
          <MessageSquare size={22} />
          <div>
            <span>Total Messages</span>
            <h2>{messages.length}</h2>
          </div>
        </div>

        <div className="message-stat-card unread">
          <Mail size={22} />
          <div>
            <span>Unread</span>
            <h2>{unreadCount}</h2>
          </div>
        </div>

        <div className="message-stat-card">
          <MailOpen size={22} />
          <div>
            <span>Read</span>
            <h2>{readCount}</h2>
          </div>
        </div>
      </div>

      <div className="messages-toolbar">
        <div className="messages-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search messages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="messages-filters">
          {["all", "unread", "read"].map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {error && <div className="messages-error">{error}</div>}

      <div className="messages-list">
        {loading ? (
          <div className="messages-empty">Loading messages...</div>
        ) : filteredMessages.length === 0 ? (
          <div className="messages-empty">
            <MessageSquare size={36} />
            <h3>No messages found</h3>
            <p>Messages received from your contact form will appear here.</p>
          </div>
        ) : (
          filteredMessages.map((item) => (
            <div
              className={`message-item ${!item.isRead ? "unread" : ""}`}
              key={item.id}
            >
              <div className="message-icon">
                {item.isRead ? (
                  <MailOpen size={20} />
                ) : (
                  <Mail size={20} />
                )}
              </div>

              <div
                className="message-main"
                onClick={() => setSelectedMessage(item)}
              >
                <div className="message-top">
                  <strong>{item.name}</strong>
                  {!item.isRead && <span className="unread-dot" />}
                  <span className="message-date">
                    <Clock size={13} />
                    {formatDate(item.createdAt)}
                  </span>
                </div>

                <p className="message-email">{item.email}</p>
                <h3>{item.subject}</h3>
                <p className="message-preview">{item.message}</p>
              </div>

              <div className="message-actions">
                <button
                  title={item.isRead ? "Mark unread" : "Mark read"}
                  onClick={() => handleStatus(item)}
                >
                  {item.isRead ? (
                    <Mail size={17} />
                  ) : (
                    <MailOpen size={17} />
                  )}
                </button>

                <button
                  className="delete"
                  title="Delete message"
                  onClick={() => handleDelete(item.id)}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedMessage && (
        <div
          className="message-modal-overlay"
          onClick={() => setSelectedMessage(null)}
        >
          <div
            className="message-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="message-modal-header">
              <h2>Message Details</h2>
              <button onClick={() => setSelectedMessage(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="message-detail">
              <label>From</label>
              <p>{selectedMessage.name}</p>

              <label>Email</label>
              <p>{selectedMessage.email}</p>

              <label>Subject</label>
              <p>{selectedMessage.subject}</p>

              <label>Received</label>
              <p>{formatDate(selectedMessage.createdAt)}</p>

              <label>Message</label>
              <div className="message-detail-content">
                {selectedMessage.message}
              </div>
            </div>

            <div className="message-modal-actions">
              <button
                className="message-status-button"
                onClick={() => handleStatus(selectedMessage)}
              >
                {selectedMessage.isRead
                  ? "Mark as Unread"
                  : "Mark as Read"}
              </button>

              <a href={`mailto:${selectedMessage.email}`}>
                Reply by Email
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Messages;
