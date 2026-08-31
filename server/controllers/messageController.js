import Message from '../models/Message.js';
import mongoose from 'mongoose';

export const sendMessage = async (req, res) => {
  try {
    const { receiverId, itemId, body } = req.body;
    
    if (!receiverId || !itemId || !body) {
      return res.status(400).json({ message: 'Please provide receiver, item, and body' });
    }

    const message = new Message({
      sender: req.user._id,
      receiver: receiverId,
      item: itemId,
      body
    });

    const createdMessage = await message.save();
    res.status(201).json(createdMessage);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getConversations = async (req, res) => {
  try {
    // Get unique combinations of user and item we have chatted about
    const userId = req.user._id;
    
    const conversations = await Message.aggregate([
      {
        $match: {
          $or: [
            { sender: userId },
            { receiver: userId }
          ]
        }
      },
      {
        $sort: { createdAt: -1 }
      },
      {
        $group: {
          _id: {
            item: "$item",
            // The other person in the conversation
            otherUser: {
              $cond: [
                { $eq: ["$sender", userId] },
                "$receiver",
                "$sender"
              ]
            }
          },
          lastMessage: { $first: "$$ROOT" }
        }
      },
      {
        $lookup: {
          from: "users",
          localField: "_id.otherUser",
          foreignField: "_id",
          as: "otherUserDetails"
        }
      },
      {
        $lookup: {
          from: "items",
          localField: "_id.item",
          foreignField: "_id",
          as: "itemDetails"
        }
      },
      {
        $unwind: "$otherUserDetails"
      },
      {
        $unwind: "$itemDetails"
      },
      {
        $project: {
          _id: 0,
          otherUser: {
            _id: "$otherUserDetails._id",
            name: "$otherUserDetails.name",
            avatar: "$otherUserDetails.avatar"
          },
          item: {
            _id: "$itemDetails._id",
            title: "$itemDetails.title",
            imageUrl: "$itemDetails.imageUrl"
          },
          lastMessage: 1
        }
      },
      {
        $sort: { "lastMessage.createdAt": -1 }
      }
    ]);

    res.json(conversations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMessagesWithUser = async (req, res) => {
  try {
    const { userId, itemId } = req.params;
    const myId = req.user._id;

    const messages = await Message.find({
      item: itemId,
      $or: [
        { sender: myId, receiver: userId },
        { sender: userId, receiver: myId }
      ]
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const markAsRead = async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);

    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    if (message.receiver.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    message.read = true;
    await message.save();

    res.json({ message: 'Message marked as read' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
