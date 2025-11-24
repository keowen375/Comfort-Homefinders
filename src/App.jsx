import React, { useState } from "react";
import { sendMessage } from "./services/chat";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function ComfortHomefinders() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "👋 Hi there! Welcome to Comfort Homefinders. I can help you find your dream property. Try asking: “Show me houses under $100,000 in Nairobi.”",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { from: "user", text: input };
    // optimistic update
    setMessages((m) => [...m, userMsg]);
    setInput("");

    try {
      const res = await sendMessage(input);
      setMessages((m) => [...m, { from: "bot", text: res.reply }]);
    } catch (err) {
      // fallback placeholder reply
      setMessages((m) => [
        ...m,
        { from: "bot", text: "🤖 (AI placeholder): I'll soon respond intelligently to your queries!" },
      ]);
      console.error("chat API error", err);
    }
  };

  const listings = [
    {
      id: 1,
      title: "Modern Apartment in Nairobi",
      price: "$95,000",
      location: "Nairobi, Kenya",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "Beachfront Villa",
      price: "$250,000",
      location: "Mombasa, Kenya",
      img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      title: "Cozy Family Home",
      price: "$130,000",
      location: "Nakuru, Kenya",
      img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-4 bg-white shadow">
        <h1 className="text-5xl font-bold text-indigo-600 underline">Comfort homefinders</h1>
        <div className="space-x-6">
          <a href="#listings" className="text-gray-600 hover:text-indigo-600">
            Listings
          </a>
          <a href="#contact" className="text-gray-600 hover:text-indigo-600">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-4"
        >
          Find Your Dream Home with AI Assistance
        </motion.h2>
        <p className="text-lg mb-6">
          Buy or rent properties across Kenya. Let our AI chatbot help you find the perfect match!
        </p>
        <button className="bg-white text-indigo-600 font-semibold px-6 py-2 rounded-lg shadow hover:bg-gray-100 transition">
          Get Started
        </button>
      </section>

      {/* Property Listings */}
      <section id="listings" className="py-16 px-8 grid md:grid-cols-3 gap-8">
        {listings.map((item) => (
          <div
            key={item.id}
            className="shadow-lg rounded-2xl overflow-hidden bg-white"
          >
            <img
              src={item.img}
              alt={item.title}
              className="h-56 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
              <p className="text-gray-500">{item.location}</p>
              <p className="text-indigo-600 font-bold mt-2">{item.price}</p>
              <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
                View Details
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-16 bg-white text-center border-t border-gray-200"
      >
        <h2 className="text-3xl font-bold text-indigo-600 mb-6">Contact Us</h2>
        <p className="text-gray-600 mb-2">
          📍 Location: Nairobi, Kenya
        </p>
        <p className="text-gray-600 mb-2">
          📞 Phone:{" "}
          <a href="tel:+254712345678" className="text-indigo-600 hover:underline">
            +254 712 345 678
          </a>
        </p>
        <p className="text-gray-600">
          ✉️ Email:{" "}
          <a
            href="mailto:info@comforthomefinders.com"
            className="text-indigo-600 hover:underline"
          >
            info@comforthomefinders.com
          </a>
        </p>
      </section>

      {/* Chatbot Widget */}
      <div className="fixed bottom-6 right-6">
        {!chatOpen ? (
          <button
            onClick={() => setChatOpen(true)}
            className="rounded-full p-4 shadow-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            <MessageCircle size={24} />
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white w-80 h-96 shadow-2xl rounded-2xl flex flex-col"
          >
            <div className="bg-indigo-600 text-white p-3 rounded-t-2xl flex justify-between items-center">
              <h4 className="font-semibold">Comfort Homefinders Chatbot</h4>
              <button onClick={() => setChatOpen(false)}>✕</button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`p-2 rounded-lg ${
                    m.from === "bot"
                      ? "bg-gray-100 text-gray-700 self-start"
                      : "bg-indigo-100 text-indigo-800 self-end"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <div className="p-2 border-t flex">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 border rounded-lg px-2"
              />
              <button
                onClick={handleSend}
                className="ml-2 bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700 transition"
              >
                Send
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
