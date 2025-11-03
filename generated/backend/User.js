// User model
Below is a comprehensive guide to setting up an Express.js API with MongoDB for creating, reading, updating, and deleting (CRUD) tasks. This includes setting up the server, designing the task schema, connecting to MongoDB, and implementing the necessary routes and controllers.

### Project Structure

Here's a simple project structure for clarity:

```
project/
│
├── models/
│   └── Task.js
│
├── routes/
│   └── tasks.js
│
├── controllers/
│   └── taskController.js
│
├── server.js
│
├── package.json
│
└── .env
```

### 1. Initialize the Project

First, set up a new Node.js project and install the necessary dependencies.

```bash
mkdir task-manager
cd task-manager
npm init -y
npm install express mongoose dotenv
npm install --save-dev nodemon
```

- **express**: Web framework for Node.js.
- **mongoose**: ODM (Object Data Modeling) library for MongoDB and Node.js.
- **dotenv**: Loads environment variables from a `.env` file.
- **nodemon**: For automatically restarting the server during development.

### 2. Configure `package.json` Scripts

Update the `scripts` section in `package.json` to use `nodemon` for development:

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
},
```

### 3. Create a `.env` File

Create a `.env` file in the root directory to store environment variables:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
```

**Note**: Replace `mongodb://localhost:27017/taskmanager` with your actual MongoDB connection string if you're using a hosted service like MongoDB Atlas.

### 4. Define the Task Model (`models/Task.js`)

```javascript
// models/Task.js

const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
      maxlength: [500, 'Description cannot be more than 500 characters'],
    },
    completed: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Task', TaskSchema);
```

### 5. Create the Task Controller (`controllers/taskController.js`)

```javascript
// controllers/taskController.js

const Task = require('../models/Task');

// @desc    Get all tasks
// @route   GET /api/v1/tasks
// @access  Public
exports.getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find();
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// @desc    Get single task
// @route   GET /api/v1/tasks/:id
// @access  Public
exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// @desc    Create new task
// @route   POST /api/v1/tasks
// @access  Public
exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json({
      success: true,
      data: task,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// @desc    Update task
// @route   PUT /api/v1/tasks/:id
// @access  Public
exports.updateTask = async (req, res, next) => {
  try {
    let task = await Task.findById(req.params.id);

   