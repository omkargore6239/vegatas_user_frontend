import React, { useEffect, useState } from "react";
import axios from "axios";
import ChatContainer from "./ChatContainer";
import { STORAGE_KEYS } from "../../utils/constants";
import { X, MessageCircle } from "lucide-react";

const ChatInboxModal = ({ isOpen, onClose }) => {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const fetchChats = async () => {
      setLoading(true);
      try {
        const userDataString = localStorage.getItem(STORAGE_KEYS.USER);
        const userData = userDataString ? JSON.parse(userDataString) : {};
        const currentUserId = userData.data ? userData.data.id : null;
        const jwtToken = localStorage.getItem(STORAGE_KEYS.TOKEN);

        if (currentUserId) {
          const response = await axios.get(
            `http://localhost:8081/api/chats/user/${currentUserId}`,
            {
              headers: { Authorization: `Bearer ${jwtToken}` },
            }
          );
          setChats(response.data || []);
        }
      } catch (error) {
        console.error("Error fetching chats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchChats();
  }, [isOpen]);

  if (!isOpen) return null;

  // ✅ If a chat is selected, show ChatContainer
  if (selectedChat) {
    const userDataString = localStorage.getItem(STORAGE_KEYS.USER);
    const userData = userDataString ? JSON.parse(userDataString) : {};
    const currentUserId = userData.data ? userData.data.id : null;

    // Determine if current user is seller or buyer
    const isSeller = selectedChat.sellerId === currentUserId;
    const contactUserId = isSeller
      ? selectedChat.buyerId
      : selectedChat.sellerId;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg w-full max-w-2xl h-[80vh] flex flex-col">
          {/* Header */}
          <div className="p-4 border-b flex justify-between items-center">
            <button
              onClick={() => setSelectedChat(null)}
              className="text-gray-600 hover:text-gray-800 flex items-center gap-2"
            >
              ← Back to Inbox
            </button>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={24} />
            </button>
          </div>

          {/* Chat Container */}
          <div className="flex-1 overflow-hidden">
            <ChatContainer
              contactName={
                isSeller ? `Buyer ${contactUserId}` : `Seller ${contactUserId}`
              }
              contactPhone="Unknown"
              contactUserId={contactUserId}
              vehicle={{
                id: selectedChat.bikeId,
                addedBy: selectedChat.sellerId,
              }}
              onBack={() => setSelectedChat(null)}
            />
          </div>
        </div>
      </div>
    );
  }

  // ✅ Show Inbox List
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg w-full max-w-md max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <MessageCircle size={24} />
            Chat Inbox
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto p-4">
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
              <p className="text-gray-600 mt-4">Loading chats...</p>
            </div>
          ) : chats.length === 0 ? (
            <div className="text-center py-8">
              <MessageCircle size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">No chats yet</p>
              <p className="text-gray-400 text-sm mt-2">
                Start a conversation with a seller!
              </p>
            </div>
          ) : (
            <ul className="space-y-2">
              {chats.map((chat) => {
                const userDataString = localStorage.getItem(STORAGE_KEYS.USER);
                const userData = userDataString
                  ? JSON.parse(userDataString)
                  : {};
                const currentUserId = userData.data ? userData.data.id : null;
                const isSeller = chat.sellerId === currentUserId;
                const otherUserId = isSeller ? chat.buyerId : chat.sellerId;

                return (
                  <li
                    key={chat.id}
                    className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => setSelectedChat(chat)}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-gray-900">
                          {isSeller ? `Buyer` : `Seller`} {otherUserId}
                        </p>
                        <p className="text-sm text-gray-600">
                          Bike ID: {chat.bikeId}
                        </p>
                      </div>
                      <button className="text-blue-600 text-sm font-medium">
                        Open →
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatInboxModal;
