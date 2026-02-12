// import React, { useEffect, useState, useRef } from "react";
// import SockJS from "sockjs-client";
// import { Client } from "@stomp/stompjs";
// import axios from "axios";
// import { useAuth } from "../../context/AuthContext";
// import { STORAGE_KEYS } from "../../utils/constants";

// const WEBSOCKET_URL = "http://localhost:8081/ws";
// const API_BASE_URL = "http://localhost:8081/api";

// function safeBigInt(value) {
//   try {
//     if (value === null || value === undefined) return null;
//     if (typeof value === "number") return BigInt(value);
//     if (typeof value === "string" && /^\d+$/.test(value)) return BigInt(value);
//     return null;
//   } catch {
//     return null;
//   }
// }

// function isDuplicate(existingMessages, incoming) {
//   if (!incoming) return false;
//   if (incoming.id && !String(incoming.id).startsWith("temp-")) {
//     return existingMessages.some((m) => String(m.id) === String(incoming.id));
//   }
//   if (incoming.clientTempId) {
//     const hasTempMatch = existingMessages.some(
//       (m) =>
//         String(m.id || "").startsWith("temp-") &&
//         (m.clientTempId === incoming.clientTempId ||
//           String(m.id) === incoming.clientTempId)
//     );
//     if (hasTempMatch) return false;
//   }
//   const incomingText = (incoming.message || "").trim();
//   const incomingSender = String(incoming.senderId || "");
//   const incomingTs = incoming.createdAt
//     ? new Date(incoming.createdAt).getTime()
//     : null;

//   return existingMessages.some((m) => {
//     const mText = (m.message || "").trim();
//     const mSender = String(m.senderId || "");
//     const mTs = m.createdAt ? new Date(m.createdAt).getTime() : null;
//     if (mSender === incomingSender && mText === incomingText) {
//       if (!incomingTs || !mTs) return true;
//       return Math.abs((incomingTs || 0) - (mTs || 0)) <= 2000;
//     }
//     return false;
//   });
// }

// const ChatContainer = ({
//   contactName,
//   contactPhone,
//   contactUserId,
//   enquiry,
//   vehicle,
//   enquiryType,
//   onBack,
// }) => {
//   const { userId: contextUserId } = useAuth();
//   const userDataString = localStorage.getItem(STORAGE_KEYS.USER);
//   const userData = userDataString ? JSON.parse(userDataString) : {};
//   const currentUserId = contextUserId || (userData.data && userData.data.id);
//   const jwtToken = localStorage.getItem(STORAGE_KEYS.TOKEN);

//   const [chatId, setChatId] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [inputMessage, setInputMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(true);

//   const stompClient = useRef(null);
//   const activeSubs = useRef([]);
//   const connectedRef = useRef(false);
//   const messagesEndRef = useRef(null);
//   const pendingMessagesRef = useRef(new Map());

//   const scrollToBottom = () =>
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

//   // GET messages ONLY using chatId!
//   useEffect(() => {
//     if (!contactUserId || !currentUserId || !vehicle?.id) return;

//     async function initializeChat() {
//       setIsLoading(true);
//       const sellerId = safeBigInt(contactUserId);
//       const buyerId = safeBigInt(currentUserId);
//       const bikeId = safeBigInt(vehicle.id);
//       if (!sellerId || !buyerId || !bikeId) {
//         setIsLoading(false);
//         return;
//       }
//       try {
//         const headers = { Authorization: `Bearer ${jwtToken}` };
//         // First, get chat id using /initialize (unchanged)
//         const response = await axios.get(`${API_BASE_URL}/chats/initialize`, {
//           params: {
//             bikeId: bikeId.toString(),
//             sellerId: sellerId.toString(),
//             buyerId: buyerId.toString(),
//           },
//           headers,
//         });

//         const { chat } = response.data;
//         setChatId(chat.id);

//         // MAIN GET CALL: fetch messages using chatId only (no userId param!)
//         const msgRes = await axios.get(
//           `${API_BASE_URL}/chats/${chat.id}/messages`,
//           { headers }
//         );
//         setMessages(msgRes.data || []);
//         scrollToBottom();
//       } catch (error) {
//         // Error handling
//       } finally {
//         setIsLoading(false);
//       }
//     }

//     initializeChat();
//   }, [contactUserId, currentUserId, vehicle?.id, jwtToken]);

//   // WebSocket logic unchanged
//   useEffect(() => {
//     if (!chatId || !currentUserId) return;
//     const cleanExistingClient = async () => {
//       if (stompClient.current) {
//         try {
//           activeSubs.current.forEach((s) => s.unsubscribe());
//         } catch {}
//         activeSubs.current = [];
//         try {
//           stompClient.current.deactivate();
//         } catch {}
//         stompClient.current = null;
//         connectedRef.current = false;
//       }
//     };

//     (async () => {
//       await cleanExistingClient();
//       const socket = new SockJS(`${WEBSOCKET_URL}?access_token=${jwtToken}`);
//       const client = new Client({
//         webSocketFactory: () => socket,
//         debug: (str) => {},
//         reconnectDelay: 5000,
//         connectHeaders: { Authorization: `Bearer ${jwtToken}` },
//         onConnect: () => {
//           connectedRef.current = true;
//           try {
//             const userSubscription = client.subscribe(
//               `/user/${currentUserId}/queue/new-message`,
//               (message) => {
//                 try {
//                   const body = JSON.parse(message.body);
//                   if (body.chatId === chatId) {
//                     setMessages((prev) => {
//                       let updated = prev;
//                       if (body.clientTempId) {
//                         updated = prev.filter(
//                           (m) =>
//                             m.clientTempId !== body.clientTempId &&
//                             String(m.id) !== body.clientTempId
//                         );
//                         pendingMessagesRef.current.delete(body.clientTempId);
//                       }
//                       if (isDuplicate(updated, body)) return prev;
//                       return [...updated, body];
//                     });
//                     scrollToBottom();
//                   }
//                 } catch {}
//               }
//             );
//             activeSubs.current = [userSubscription];
//           } catch {}
//         },
//         onStompError: () => {},
//         onWebSocketError: () => {},
//         onDisconnect: () => {
//           connectedRef.current = false;
//         },
//       });

//       stompClient.current = client;
//       client.activate();
//     })();

//     return () => {
//       try {
//         activeSubs.current.forEach((s) => s.unsubscribe());
//       } catch {}
//       activeSubs.current = [];
//       try {
//         stompClient.current?.deactivate();
//       } catch {}
//       stompClient.current = null;
//       connectedRef.current = false;
//     };
//   }, [chatId, currentUserId, jwtToken]);

//   // Send message logic unchanged
//   const sendMessage = async () => {
//     if (
//       !inputMessage.trim() ||
//       !chatId ||
//       !stompClient.current ||
//       !connectedRef.current
//     )
//       return;

//     const senderId = safeBigInt(currentUserId);
//     const receiverId = safeBigInt(contactUserId);
//     if (!senderId || !receiverId) return;

//     const tempId = `temp-${Date.now()}-${Math.random()}`;
//     const createdAt = new Date().toISOString();

//     const messageBody = {
//       senderId: senderId.toString(),
//       receiverId: receiverId.toString(),
//       message: inputMessage,
//       isRead: false,
//       messageType: "TEXT",
//       chatId,
//       clientTempId: tempId,
//       createdAt,
//     };

//     setMessages((prev) => [...prev, { ...messageBody, id: tempId }]);
//     pendingMessagesRef.current.set(tempId, Date.now());
//     setInputMessage("");
//     scrollToBottom();

//     try {
//       stompClient.current.publish({
//         destination: `/app/chats/${chatId}/messages`,
//         body: JSON.stringify(messageBody),
//         headers: { Authorization: `Bearer ${jwtToken}` },
//       });
//       setTimeout(() => {
//         if (pendingMessagesRef.current.has(tempId)) {
//           setMessages((prev) =>
//             prev.map((m) =>
//               m.clientTempId === tempId
//                 ? {
//                     ...m,
//                     id: `confirmed-${Date.now()}`,
//                     clientTempId: undefined,
//                   }
//                 : m
//             )
//           );
//           pendingMessagesRef.current.delete(tempId);
//         }
//       }, 2000);
//     } catch (error) {
//       setMessages((prev) => prev.filter((m) => m.clientTempId !== tempId));
//       pendingMessagesRef.current.delete(tempId);
//     }
//   };

//   useEffect(() => {
//     const timeoutId = setTimeout(() => {
//       setMessages((prev) => {
//         const messageMap = new Map();
//         prev.forEach((msg) => {
//           const key = `${msg.senderId}-${msg.message}-${msg.chatId}`;
//           const isTemp = String(msg.id || "").startsWith("temp-");
//           const existing = messageMap.get(key);
//           if (!existing) {
//             messageMap.set(key, msg);
//           } else {
//             const existingIsTemp = String(existing.id || "").startsWith(
//               "temp-"
//             );
//             if (!isTemp && existingIsTemp) {
//               messageMap.set(key, msg);
//             }
//           }
//         });
//         return Array.from(messageMap.values()).sort((a, b) => {
//           const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
//           const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
//           return ta - tb;
//         });
//       });
//     }, 1500);

//     return () => clearTimeout(timeoutId);
//   }, [messages.length]);

//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center h-full bg-white">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
//           <p className="text-gray-600">Loading chat...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col h-full bg-white shadow rounded">
//       <div className="flex-1 overflow-y-auto p-4 space-y-2">
//         {messages.length === 0 ? (
//           <div className="text-center text-gray-500 mt-8">
//             <p>No messages yet. Start the conversation!</p>
//           </div>
//         ) : (
//           messages.map((msg) => {
//             const isMine = String(msg.senderId) === String(currentUserId);
//             const isOptimistic = String(msg.id || "").startsWith("temp-");
//             return (
//               <div
//                 key={msg.id || msg.clientTempId}
//                 className={`flex ${isMine ? "justify-end" : "justify-start"}`}
//               >
//                 <div
//                   className={`max-w-xs px-4 py-2 rounded-lg ${
//                     isMine
//                       ? "bg-blue-500 text-white"
//                       : "bg-gray-200 text-gray-900"
//                   } ${isOptimistic ? "opacity-60" : ""}`}
//                 >
//                   <p className="break-words whitespace-pre-wrap">
//                     {msg.message}
//                   </p>
//                   <small className="block text-xs text-right mt-1 opacity-70">
//                     {msg.createdAt
//                       ? new Date(msg.createdAt).toLocaleTimeString([], {
//                           hour: "2-digit",
//                           minute: "2-digit",
//                         })
//                       : ""}
//                     {isOptimistic && " • Sending..."}
//                   </small>
//                 </div>
//               </div>
//             );
//           })
//         )}
//         <div ref={messagesEndRef} />
//       </div>
//       <div className="border-t p-4">
//         <div className="flex space-x-2">
//           <input
//             type="text"
//             placeholder="Type your message..."
//             value={inputMessage}
//             onChange={(e) => setInputMessage(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter" && !e.shiftKey) {
//                 e.preventDefault();
//                 sendMessage();
//               }
//             }}
//             className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             disabled={!connectedRef.current}
//           />
//           <button
//             onClick={sendMessage}
//             disabled={!inputMessage.trim() || !chatId || !connectedRef.current}
//             className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//           >
//             Send
//           </button>
//         </div>
//         {!connectedRef.current && chatId && (
//           <p className="text-xs text-orange-500 mt-2">
//             Connecting to chat server...
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ChatContainer;

import React, { useEffect, useState, useRef } from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { STORAGE_KEYS } from "../../utils/constants";

const WEBSOCKET_URL = "http://localhost:8081/ws";
const API_BASE_URL = "http://localhost:8081/api";

function safeBigInt(value) {
  try {
    if (value === null || value === undefined) return null;
    if (typeof value === "number") return BigInt(value);
    if (typeof value === "string" && /^\d+$/.test(value)) return BigInt(value);
    return null;
  } catch {
    return null;
  }
}

// function isDuplicate(existingMessages, incoming) {
//   if (!incoming) return false;
//   if (incoming.id && !String(incoming.id).startsWith("temp-")) {
//     return existingMessages.some((m) => String(m.id) === String(incoming.id));
//   }
//   if (incoming.clientTempId) {
//     const hasTempMatch = existingMessages.some(
//       (m) =>
//         String(m.id || "").startsWith("temp-") &&
//         (m.clientTempId === incoming.clientTempId ||
//           String(m.id) === incoming.clientTempId)
//     );
//     if (hasTempMatch) return false;
//   }
//   const incomingText = (incoming.message || "").trim();
//   const incomingSender = String(incoming.senderId || "");
//   const incomingTs = incoming.createdAt
//     ? new Date(incoming.createdAt).getTime()
//     : null;

//   return existingMessages.some((m) => {
//     const mText = (m.message || "").trim();
//     const mSender = String(m.senderId || "");
//     const mTs = m.createdAt ? new Date(m.createdAt).getTime() : null;
//     if (mSender === incomingSender && mText === incomingText) {
//       if (!incomingTs || !mTs) return true;
//       return Math.abs((incomingTs || 0) - (mTs || 0)) <= 2000;
//     }
//     return false;
//   });
// }
function isDuplicate(existingMessages, incoming) {
  if (!incoming) return false;
  if (incoming.id && !String(incoming.id).startsWith("temp-")) {
    return existingMessages.some((m) => String(m.id) === String(incoming.id));
  }
  if (incoming.clientTempId) {
    return existingMessages.some(
      (m) =>
        m.clientTempId === incoming.clientTempId ||
        String(m.id) === incoming.clientTempId
    );
  }
  return false;
}

const ChatContainer = ({
  contactName,
  contactPhone,
  contactUserId,
  vehicle,
}) => {
  const { userId: contextUserId } = useAuth();
  const userDataString = localStorage.getItem(STORAGE_KEYS.USER);
  const userData = userDataString ? JSON.parse(userDataString) : {};
  const currentUserId = contextUserId || (userData.data && userData.data.id);
  const jwtToken = localStorage.getItem(STORAGE_KEYS.TOKEN);

  const [chatId, setChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const stompClient = useRef(null);
  const activeSubs = useRef([]);
  const connectedRef = useRef(false);
  const messagesEndRef = useRef(null);
  const pendingMessagesRef = useRef(new Map());

  const scrollToBottom = () =>
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

  // ** UPDATED ROLES LOGIC **
  const bikeOwnerId = vehicle.addedBy;
  const isUserOwner = String(currentUserId) === String(bikeOwnerId);
  const sellerId = safeBigInt(bikeOwnerId);
  const buyerId = isUserOwner
    ? safeBigInt(contactUserId)
    : safeBigInt(currentUserId);

  // ✅ CHAT INITIALIZATION
  useEffect(() => {
    if (!sellerId || !buyerId || !vehicle?.id) {
      setError("Missing required information to start chat");
      setIsLoading(false);
      return;
    }
    async function initializeChat() {
      setIsLoading(true);
      setError(null);
      const bikeId = safeBigInt(vehicle.id);
      try {
        const headers = { Authorization: `Bearer ${jwtToken}` };
        const initResponse = await axios.get(
          `${API_BASE_URL}/chats/initialize`,
          {
            params: {
              bikeId: bikeId.toString(),
              sellerId: sellerId.toString(),
              buyerId: buyerId.toString(),
            },
            headers,
          }
        );
        const { chat } = initResponse.data;
        if (!chat || !chat.id)
          throw new Error("Chat ID not received from server");
        setChatId(chat.id);

        // fetch messages
        const msgResponse = await axios.get(
          `${API_BASE_URL}/chats/${chat.id}/messages`,
          { headers }
        );
        // normalize senderId/receiverId always for frontend
        const normalized = (msgResponse.data || []).map((msg) => ({
          ...msg,
          senderId: msg.senderId || msg.sender,
          receiverId: msg.receiverId || msg.receiver,
        }));
        setMessages(normalized);
        scrollToBottom();
      } catch (error) {
        setError(
          error?.response?.data?.message ||
            error?.message ||
            "Failed to load chat"
        );
      } finally {
        setIsLoading(false);
      }
    }
    initializeChat();
  }, [contactUserId, currentUserId, vehicle?.id, jwtToken]);

  // ✅ WEBSOCKET CONNECTION
  useEffect(() => {
    if (!chatId || !currentUserId) return;
    const cleanExistingClient = async () => {
      if (stompClient.current) {
        try {
          activeSubs.current.forEach((s) => s.unsubscribe());
        } catch {}
        activeSubs.current = [];
        try {
          stompClient.current.deactivate();
        } catch {}
        stompClient.current = null;
        connectedRef.current = false;
      }
    };
    (async () => {
      await cleanExistingClient();
      const socket = new SockJS(`${WEBSOCKET_URL}?access_token=${jwtToken}`);
      const client = new Client({
        webSocketFactory: () => socket,
        debug: (str) => console.log("[STOMP]", str),
        reconnectDelay: 5000,
        connectHeaders: { Authorization: `Bearer ${jwtToken}` },
        onConnect: () => {
          connectedRef.current = true;
          try {
            const subscriptionPath = `/user/${currentUserId}/queue/new-message`;
            const userSubscription = client.subscribe(
              subscriptionPath,
              (message) => {
                try {
                  const body = JSON.parse(message.body);
                  if (body.chatId === chatId) {
                    setMessages((prev) => {
                      let updated = prev;
                      if (body.clientTempId) {
                        updated = prev.filter(
                          (m) =>
                            m.clientTempId !== body.clientTempId &&
                            String(m.id) !== body.clientTempId
                        );
                        pendingMessagesRef.current.delete(body.clientTempId);
                      }
                      if (isDuplicate(updated, body)) return prev;
                      return [...updated, body];
                    });
                    scrollToBottom();
                  }
                } catch {}
              }
            );
            activeSubs.current = [userSubscription];
          } catch {}
        },
        onStompError: (frame) => {},
        onWebSocketError: (err) => {},
        onDisconnect: () => {
          connectedRef.current = false;
        },
      });

      stompClient.current = client;
      client.activate();
    })();
    return () => {
      try {
        activeSubs.current.forEach((s) => s.unsubscribe());
      } catch {}
      activeSubs.current = [];
      try {
        stompClient.current?.deactivate();
      } catch {}
      stompClient.current = null;
      connectedRef.current = false;
    };
  }, [chatId, currentUserId, jwtToken]);

  // ✅ SEND MESSAGE WITH ROLES
  const sendMessage = async () => {
    if (
      !inputMessage.trim() ||
      !chatId ||
      !stompClient.current ||
      !connectedRef.current
    )
      return;

    // sender/user always current user, receiver = opposite as per owner's role
    const senderId = safeBigInt(currentUserId);
    const receiverId = isUserOwner
      ? safeBigInt(contactUserId)
      : safeBigInt(vehicle.addedBy);

    if (!senderId || !receiverId) return;

    const tempId = `temp-${Date.now()}-${Math.random()}`;
    const createdAt = new Date().toISOString();

    const messageBody = {
      senderId: senderId.toString(),
      receiverId: receiverId.toString(),
      message: inputMessage,
      isRead: false,
      messageType: "TEXT",
      chatId,
      clientTempId: tempId,
      createdAt,
    };

    setMessages((prev) => [...prev, { ...messageBody, id: tempId }]);
    pendingMessagesRef.current.set(tempId, Date.now());
    setInputMessage("");
    scrollToBottom();

    try {
      stompClient.current.publish({
        destination: `/app/chats/${chatId}/messages`,
        body: JSON.stringify(messageBody),
        headers: { Authorization: `Bearer ${jwtToken}` },
      });
      setTimeout(() => {
        if (pendingMessagesRef.current.has(tempId)) {
          setMessages((prev) =>
            prev.map((m) =>
              m.clientTempId === tempId
                ? {
                    ...m,
                    id: `confirmed-${Date.now()}`,
                    clientTempId: undefined,
                  }
                : m
            )
          );
          pendingMessagesRef.current.delete(tempId);
        }
      }, 2000);
    } catch (error) {
      setMessages((prev) => prev.filter((m) => m.clientTempId !== tempId));
      pendingMessagesRef.current.delete(tempId);
    }
  };

  // Cleanup duplicate messages
  // useEffect(() => {
  //   const timeoutId = setTimeout(() => {
  //     setMessages((prev) => {
  //       const messageMap = new Map();
  //       prev.forEach((msg) => {
  //         const key = `${msg.senderId}-${msg.message}-${msg.chatId}`;
  //         const isTemp = String(msg.id || "").startsWith("temp-");
  //         const existing = messageMap.get(key);
  //         if (!existing) {
  //           messageMap.set(key, msg);
  //         } else {
  //           const existingIsTemp = String(existing.id || "").startsWith(
  //             "temp-"
  //           );
  //           if (!isTemp && existingIsTemp) {
  //             messageMap.set(key, msg);
  //           }
  //         }
  //       });
  //       return Array.from(messageMap.values()).sort((a, b) => {
  //         const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
  //         const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
  //         return ta - tb;
  //       });
  //     });
  //   }, 1500);

  //   return () => clearTimeout(timeoutId);
  // }, [messages.length]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setMessages((prev) => {
        // Remove ONLY optimistic+confirmed match by tempId
        const byTempId = new Map();
        prev.forEach((msg) => {
          if (msg.clientTempId) {
            // Only keep real version if exists
            const realMsg = prev.find(
              (m) =>
                m.id &&
                String(m.id) !== String(msg.id) &&
                (m.clientTempId === msg.clientTempId ||
                  String(m.id) === msg.clientTempId)
            );
            if (realMsg) return; // skip temp, real exists
          }
          byTempId.set(msg.id || msg.clientTempId, msg);
        });
        // Preserve all repeated/same-text messages!
        const sorted = Array.from(byTempId.values()).sort((a, b) => {
          const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return ta - tb;
        });
        return sorted;
      });
    }, 1500);
    return () => clearTimeout(timeoutId);
  }, [messages.length]);

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading chat...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex items-center justify-center h-full bg-white">
        <div className="text-center p-6">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Unable to Load Chat
          </h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white shadow rounded">
      {/* Chat header */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg">{contactName || "Seller"}</h3>
            {contactPhone && (
              <p className="text-sm text-gray-600">{contactPhone}</p>
            )}
          </div>
          <div className="text-sm text-gray-500">Chat ID: {chatId}</div>
        </div>
      </div>

      {/* Messages container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 mt-8">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((msg) => {
            const isMine = String(msg.senderId) === String(currentUserId);
            const isOptimistic = String(msg.id || "").startsWith("temp-");
            return (
              <div
                key={msg.id || msg.clientTempId}
                className={`flex ${isMine ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    isMine
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-gray-900"
                  } ${isOptimistic ? "opacity-60" : ""}`}
                >
                  <p className="break-words whitespace-pre-wrap">
                    {msg.message}
                  </p>
                  <small className="block text-xs text-right mt-1 opacity-70">
                    {msg.createdAt
                      ? new Date(msg.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : ""}
                    {isOptimistic && " • Sending..."}
                  </small>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="border-t p-4">
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Type your message..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={!connectedRef.current}
          />
          <button
            onClick={sendMessage}
            disabled={!inputMessage.trim() || !chatId || !connectedRef.current}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Send
          </button>
        </div>
        {!connectedRef.current && chatId && (
          <p className="text-xs text-orange-500 mt-2">
            Connecting to chat server...
          </p>
        )}
      </div>
    </div>
  );
};

export default ChatContainer;
