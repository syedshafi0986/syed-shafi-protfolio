import ai from './images/AIvideo.png'
import chat from './images/chatty-ss.png'
import expense from "./images/expense.png"
import stock from "./images/stock.png"
export const projects = [
  {
    title: "AI Video Summarizer",
    shortDescription: "Summarizes long videos with timestamps using NLP and Gemini.",
    fullDescription:
      "Built a video summarization tool using transcript parsing and Gemini API for QnA. Includes FAISS vector search, timestamped summaries, and a chatbot UI built in Streamlit. Ideal for lectures, tutorials, and lengthy content.",
    techStack: ["Python", "Streamlit", "Gemini API", "FAISS", "NLP"],
    Image:ai,
    liveDemo: "https://your-live-demo-link.com",
  },
  {
    title: "Expense Management System",
    shortDescription: "Track income, expenses, and generate summaries with charts.",
    fullDescription:
      "This MERN-based application allows users to add incomes and expenses, view category-wise summaries, and visualize trends using charts. Includes user authentication, CRUD operations, and responsive UI for mobile and desktop.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Chart.js"],
    Image:expense,
    liveDemo: "https://your-expense-manager-link.com",
  },
  {
    title: "Real-time Chat Application",
    shortDescription: "Chat with users in real time using WebSockets and rooms.",
    fullDescription:
      "A real-time chat app built using React for frontend and Socket.io on Node.js backend. Supports multiple chat rooms, typing indicators, user presence tracking, and emojis. Fully responsive and optimized for speed.",
    techStack: ["React", "Node.js", "Socket.io", "Express", "Zustand","MongoDB"],
    Image:chat,
    liveDemo: "https://your-chat-app-link.com",
  },
  {
    title: "Stock Price Prediction Model",
    shortDescription: "Predicts stock prices using LSTM and sentiment analysis.",
    fullDescription:
      "Built a deep learning model using LSTM networks to forecast stock trends. Incorporated sentiment analysis on financial news using NLP to improve accuracy. Includes historical data preprocessing and trend visualization.",
    techStack: ["Python", "LSTM", "TensorFlow", "NLP", "Matplotlib"],
    Image:stock,
    liveDemo: "https://your-stock-predictor-link.com",
  }
];
