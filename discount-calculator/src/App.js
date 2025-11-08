import "./App.css";
import React, { useState } from "react";
import { motion } from "framer-motion";

function App() {
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [discountType, setDiscountType] = useState("Standard");
  const [finalPrice, setFinalPrice] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const calculateDiscount = () => {
    const p = parseFloat(price);
    const d = parseFloat(discount);

    if (isNaN(p) || isNaN(d) || p <= 0 || d < 0 || d > 100) {
      setFinalPrice("Invalid input");
      return;
    }

    let adjustedDiscount = d;
    if (discountType === "Premium") adjustedDiscount += 5;
    else if (discountType === "VIP") adjustedDiscount += 10;
    if (adjustedDiscount > 100) adjustedDiscount = 100;

    const discountAmount = (p * adjustedDiscount) / 100;
    const result = p - discountAmount;
    setFinalPrice(result.toFixed(2));
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center transition-colors duration-500 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gradient-to-br from-blue-100 to-indigo-200 text-gray-900"
      }`}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`p-8 rounded-3xl shadow-2xl w-[380px] text-center border ${
          darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-blue-200"
        }`}
      >
        {/* Header Section */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            🏪 Brindha Retail Store
          </h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-3 py-1 rounded-lg text-sm font-semibold transition ${
              darkMode ? "bg-gray-700 text-yellow-300" : "bg-gray-200 text-gray-800"
            }`}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        <h2 className="text-xl font-semibold mb-6 text-blue-700 dark:text-blue-300">
          💰 Discount Calculator
        </h2>

        {/* Price Input */}
        <div className="mb-4 text-left">
          <label className="block mb-2 font-medium">Original Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            placeholder="Enter original price"
          />
        </div>

        {/* Discount Type Dropdown */}
        <div className="mb-4 text-left">
          <label className="block mb-2 font-medium">Discount Type</label>
          <select
            value={discountType}
            onChange={(e) => setDiscountType(e.target.value)}
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
          >
            <option value="Standard">Standard</option>
            <option value="Premium">Premium (+5%)</option>
            <option value="VIP">VIP (+10%)</option>
          </select>
        </div>

        {/* Discount Input */}
        <div className="mb-4 text-left">
          <label className="block mb-2 font-medium">Discount (%)</label>
          <input
            type="number"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            placeholder="Enter discount percentage"
          />
        </div>

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={calculateDiscount}
          className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition font-medium"
        >
          Calculate
        </motion.button>

        {/* Final Price Output */}
        {finalPrice && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-center bg-green-100 dark:bg-green-800 py-3 rounded-lg shadow-sm"
          >
            <h2 className="text-lg font-semibold">
              Final Price:{" "}
              <span className="text-green-600 dark:text-green-300 text-xl font-bold">
                {finalPrice === "Invalid input" ? finalPrice : `₹${finalPrice}`}
              </span>
            </h2>
          </motion.div>
        )}

        {/* Footer */}
        <p className="mt-6 text-sm text-gray-500 dark:text-gray-400 italic">
          ✨ Powered by Pepagora Retail Tools ✨
        </p>
      </motion.div>
    </div>
  );
}

export default App;
