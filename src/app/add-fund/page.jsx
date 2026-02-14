"use client";
import React, { useState } from "react";
import { useUserDetails } from "../components/userDetails";
import { FiUpload } from "react-icons/fi"; 
import Loading from "../components/Loading";
import { toast } from "react-hot-toast";
import {useCheckRole} from "../hooks/useCheckRole";


const paymentMethods = ["Easypaisa", "Crypto", "Bank Transfer"];

export default function Funds() {
  const [selectedMethod, setSelectedMethod] = useState("Easypaisa");
  const [amount, setAmount] = useState("");
  const [showInstructions, setShowInstructions] = useState(false);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState("");

  const { userDetails, loading } = useUserDetails();
  useCheckRole()

  if (loading || !userDetails) {
    return <Loading />;
  }
  const handleSelectMethod = (method) => {
    setSelectedMethod(method);
  };

  const handleInitialSubmit = (e) => {
    e.preventDefault();
    if (!amount) {
      toast.error("Please enter an amount");
      return;
    }
    setShowInstructions(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

 const handleUploadSubmit = async (e) => {
  e.preventDefault();

  if (!image) {
    toast.error("Please upload an image before submitting.");
    return;
  }

  try {
    setUploading(true);
    const formData = new FormData();
    formData.append("image", image);
    formData.append("method", selectedMethod);
    formData.append("balance", amount); // 👈 Add this line

    const res = await fetch("/api/screenshot/upload", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      const errorData = await res.json();
      toast.error("Upload failed: " + (errorData.error || "Unknown error"));
      return;
    }

    const data = await res.json();
    toast.success("Image uploaded successfully!");

    // ✅ Reset form and go back to main screen
    setAmount("");
    setImage(null);
    setPreview(null);
    setUploadedUrl("");
    setShowInstructions(false);
  } catch (err) {
    toast.error("Upload error: " + err.message);
  } finally {
    setUploading(false);
  }
};




  return (
    <div className="h-full w-full bg-gray-50 overflow-y-auto">
      <main className="w-full">
        

        {!showInstructions ? (
          <section className="bg-white p-6 rounded-md shadow">
            <h2 className="text-xl font-semibold flex justify-between items-center mb-4">Add Funds <span className="border-2 border-dashed text-teal-800 border-teal-800 rounded-lg p-1"><span>{userDetails?.currency}:</span>{userDetails?.balance||"0"}</span></h2>
            <form onSubmit={handleInitialSubmit}>
              <label htmlFor="amount" className="block mb-1 font-medium">
                Amount
              </label>
              <input
                id="amount"
                type="number"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-teal-600"
                required
              />

              <label className="block mb-2 font-medium">Payment Method</label>
              <div className="flex gap-3 mb-6 flex-wrap">
                {paymentMethods.map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => handleSelectMethod(method)}
                    className={`flex-1 py-2 px-4 rounded-md border transition-colors duration-300 ${selectedMethod === method
                        ? "bg-teal-700 text-white border-teal-700"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-teal-700 hover:text-white"
                      }`}
                  >
                    {method}
                  </button>
                ))}
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-teal-800 text-white font-semibold rounded-md hover:bg-teal-700 transition-colors duration-300"
              >
                Continue
              </button>
            </form>
           
          </section>
        ) : (
          <section className="bg-white p-6 rounded-xl shadow space-y-6">
            <h1 className="text-2xl font-bold text-teal-800">
              💸 How to Add Funds
            </h1>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>
                Method: <b>{selectedMethod}</b>
              </li>
              <li>
                Amount: <b>{amount}</b>
              </li>
              <li>Send the amount to the provided account</li>
              <li><strong>Account Number</strong> 03072555389</li>
              <li><strong>Account Name</strong> 03072555389</li>
              <li>Send the amount to the provided account</li>
              <li>Take a screenshot of the transaction</li>
              <li>Upload the screenshot below</li>
              <li>After review balance will be updated in <b>30 to 60 minutes</b></li>
            </ul>

            <form
              onSubmit={handleUploadSubmit}
              className="space-y-6 bg-gray-100 p-6 rounded-lg shadow-inner border"
            >
              <div>
                <label className="block text-sm font-medium text-teal-800 mb-2">
                  Upload Transaction Screenshot
                </label>

                <div className="relative w-full">
                  <input
                    id="screenshotUpload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  <label
                    htmlFor="screenshotUpload"
                    className="flex items-center gap-2 justify-center px-4 py-2 w-full text-sm font-medium text-white bg-teal-700 rounded-lg cursor-pointer hover:bg-teal-800 transition"
                  >
                    <FiUpload className="text-lg" />
                    Choose Screenshot
                  </label>
                </div>
              </div>

              {preview && (
                <div className="mt-2">
                  <p className="text-sm font-medium text-gray-600 mb-2">
                    Uploaded Image Preview
                  </p>
                  <div className="w-[220px] h-[220px] flex justify-center items-center border-teal-700 border-2 rounded-lg overflow-hidden bg-white shadow-inner">
                    <img
                      src={preview}
                      alt="Transaction Preview"
                      className="w-[200px] h-[200px] rounded-md object-contain"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={uploading}
                className={`w-full py-3 text-white text-sm font-semibold rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-600 transition-all duration-300 ${uploading
                    ? "bg-teal-400 cursor-not-allowed"
                    : "bg-teal-700 hover:bg-teal-800"
                  }`}
              >
                {uploading ? "Uploading..." : "Submit for Review"}
              </button>
            </form>

            {uploadedUrl && (
              <div className="mt-6">
                <p className="text-teal-700 font-semibold">Uploaded Image:</p>
                <img
                  src={uploadedUrl}
                  alt="Uploaded"
                  className="mt-2 rounded-md w-full max-h-96 object-contain border"
                />
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
