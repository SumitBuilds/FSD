import express from 'express';
import {
  sendMessage,
  getConversations,
  getMessagesWithUser,
  markAsRead
} from '../controllers/messageController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .post(protect, sendMessage);

router.get('/conversations', protect, getConversations);
router.get('/conversation/:userId/:itemId', protect, getMessagesWithUser);
router.patch('/:id/read', protect, markAsRead);

export default router;
