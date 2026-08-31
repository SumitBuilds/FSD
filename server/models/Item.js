import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, 'Please add a title'], 
    trim: true 
  },
  description: { 
    type: String, 
    required: [true, 'Please add a description'] 
  },
  category: { 
    type: String, 
    enum: ['Electronics', 'Personal', 'Keys', 'Books', 'Clothing', 'Documents', 'Other'], 
    default: 'Other' 
  },
  status: { 
    type: String, 
    enum: ['lost', 'found'], 
    required: [true, 'Please specify if item is lost or found'] 
  },
  location: { 
    type: String, 
    required: [true, 'Please add a location'] 
  },
  date: { 
    type: Date, 
    required: [true, 'Please add a date'] 
  },
  imageUrl: { 
    type: String, 
    default: '' 
  },
  postedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  claimedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    default: null 
  },
  resolved: { 
    type: Boolean, 
    default: false 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

const Item = mongoose.model('Item', itemSchema);
export default Item;
