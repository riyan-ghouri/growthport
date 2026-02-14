// components/AddFundInstructions.jsx

import React from "react";

export default function AddFundInstructions() {
  return (
    <div className="bg-white p-4 rounded-md shadow">
      <h2 className="text-xl font-bold mb-2 text-teal-700">How to Add Funds</h2>
      <ul className="list-disc ml-6 text-gray-700 space-y-1">
        <li>Select your preferred payment method.</li>
        <li>Transfer the desired amount.</li>
        <li>Take a screenshot of the transaction.</li>
        <li>Upload the screenshot and submit it for review.</li>
      </ul>
    </div>
  );
}
