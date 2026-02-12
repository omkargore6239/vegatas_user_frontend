import axiosInstance from '../api/axiosInstance';

export const chatService = {
  // Get or create chat between buyer and seller
  async getOrCreateChat(sellerId, buyerId, bikeId) {
    try {
      console.log('🔍 Getting/creating chat:', { sellerId, buyerId, bikeId });
      
      // Validate inputs
      if (!sellerId || !buyerId) {
        throw new Error('Seller ID and Buyer ID are required');
      }

      // First, try to find existing chat
      const { data: buyerChats } = await axiosInstance.get(`/api/chats/user/${buyerId}`);
      
      const existingChat = buyerChats.find(chat => {
        const chatSellerId = String(chat.sellerId);
        const chatBuyerId = String(chat.buyerId);
        const chatBikeId = chat.bikeId;
        
        return (
          (chatSellerId === String(sellerId) || chatBuyerId === String(sellerId)) &&
          (chatBikeId === bikeId || !bikeId)
        );
      });

      if (existingChat) {
        console.log('✅ Found existing chat:', existingChat.id);
        return existingChat;
      }

      // If no chat exists, create first message to initialize chat
      console.log('🆕 Creating new chat...');
      const { data: newMessage } = await axiosInstance.post(`/api/chats/1/messages`, {
        senderId: String(buyerId),
        receiverId: String(sellerId),
        message: 'Hi, I am interested in your bike!',
        bikeId: bikeId || 0,
      });

      console.log('✅ New message created:', newMessage);

      // Fetch the newly created chat
      const { data: updatedChats } = await axiosInstance.get(`/api/chats/user/${buyerId}`);
      const newChat = updatedChats[updatedChats.length - 1];
      
      console.log('✅ New chat created:', newChat);
      return newChat;
      
    } catch (error) {
      console.error('❌ Error getting/creating chat:', error);
      throw error;
    }
  },

  async getUserChats(userId) {
    const { data } = await axiosInstance.get(`/api/chats/user/${userId}`);
    return data;
  },

  async getChatMessages(chatId, userId) {
    const { data } = await axiosInstance.get(`/api/chats/${chatId}/messages`, {
      params: { userId },
    });
    return data;
  },

  async sendMessage(chatId, senderId, receiverId, message) {
    const { data } = await axiosInstance.post(`/api/chats/${chatId}/messages`, {
      chatId,
      senderId: String(senderId),
      receiverId: String(receiverId),
      message,
    });
    return data;
  },

  async markAsRead(messageId, userId) {
    await axiosInstance.put(`/api/chats/messages/${messageId}/read`, null, {
      params: { userId },
    });
  },

  async getUnreadCount(userId) {
    const { data } = await axiosInstance.get(`/api/chats/user/${userId}/unread-count`);
    return data;
  },

  async getChatById(chatId) {
    const { data } = await axiosInstance.get(`/api/chats/${chatId}`);
    return data;
  },
};

