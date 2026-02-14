<h1 align="center">🚀 SMM Panel – Built with Next.js</h1>

<p align="center">
  A fully responsive and feature-rich <strong>Social Media Marketing (SMM) Panel</strong> built using <a href="https://nextjs.org" target="_blank">Next.js</a>. Users can register, manage their balance, place SMM orders, and upload transaction screenshots for fund verification.
</p>

<p align="center">
  <img src="./public/image.png" alt="SMM Panel Preview" width="800"/>
</p>

---

## 📦 Features

- 🔐 **User Authentication** with JWT  
- 💰 **Add Funds** + Upload Screenshots  
- 📊 **Balance Tracking** + Transaction History  
- 📦 **Order System** (Place New Orders, View Logs)  
- 🌐 **Fully Responsive UI** with Tailwind CSS  
- 🧑‍💼 **Admin Ready** – Easily extendable for panel management

---

## 🛠️ Tech Stack

| Tech           | Usage                                  |
|----------------|----------------------------------------|
| Next.js 14     | React Framework                        |
| MongoDB        | NoSQL Database                         |
| Mongoose       | ODM for MongoDB                        |
| Tailwind CSS   | Utility-first Styling                  |
| JWT            | Authentication via Tokens              |
| Lucide Icons   | Beautiful Open-Source Icons            |

---

## 🧩 Folder Structure

```bash
/app          → App Router Pages & Layouts  
/components   → Reusable UI Components  
/lib          → MongoDB Connection Logic  
/models       → Mongoose Schemas (e.g., User)  
/public       → Static Assets (images, icons, etc.)  
/styles       → Global & Tailwind CSS Config  
 


# Install dependencies
npm install

# Start the dev server
npm run dev

