# 💰 FinanceDash: Smart Personal Finance Dashboard

### **Project Submission for Zorvyn Internship Assessment**
**Developer:** Radheyshyam  
**Tech Stack:** React 18, Tailwind CSS v4, Recharts, Lucide Icons

---

## 🚀 Overview

**FinanceDash** is a high-performance, responsive financial management application. It allows users to track their income, expenses, and overall balance through a clean, modern interface. 

The goal of this project was to demonstrate proficiency in **React State Management**, **Role-Based Access Control (RBAC)**, and **Interactive Data Visualization** while maintaining a "production-ready" code standard.

---

## ✨ Key Features

### 1. **Interactive Analytics & Charts**
* **Balance Trend:** A dynamic area chart that tracks daily balance fluctuations, showing exactly how each transaction impacts wealth.
* **Spending Breakdown:** A color-coded donut chart that automatically categorizes expenses (e.g., Rent, Food, Shopping) to show where money is going.

### 2. **Global Customization (Theme & Currency)**
* **Dark/Light Mode:** A global theme engine that swaps the entire UI from a crisp Light mode to a high-contrast Dark Navy theme.
* **Multi-Currency Toggle:** Supports instant switching between **INR (₹)** and **USD ($)**. All values across the app update their formatting and symbols automatically.

### 3. **Role-Based Access Control (RBAC)**
* **Admin Role:** Can view, search, and access the "Add Transaction" functionality.
* **Viewer Role:** Has read-only access. The UI programmatically hides sensitive action buttons (like "+ Add") for non-admin users.

### 4. **Smart AI Insights**
* A logic layer that scans transaction history to provide:
  * **Top Spending Alert:** Automatically identifies your largest single expense.
  * **Savings Rate Tracker:** Calculates what percentage of income is being saved vs. spent.

---

## 🛠️ Technical Stack

| Tool | Purpose |
| :--- | :--- |
| **React 18** | UI Library & Functional Components |
| **Vite** | Build Tool (Fast Refresh & Optimized Bundling) |
| **Tailwind CSS v4** | Modern Utility-First Styling |
| **Recharts** | SVG-based Data Visualization |
| **Lucide React** | Consistent & Scalable Iconography |
| **React Context API** | Centralized Global State Management |

---

## 📦 Installation & Setup

To run this project on your local machine, follow these steps:

1. **Clone the Repo**
   ```bash
   git clone https://github.com/RadheySB/FinanceDash.git

2. **Install Dependencies**
   ```bash
   npm install

3. **Launch Development Server**
   ```bash
   npm run dev

4. **Production Build**
   ```Bash
   npm run build
   
The app will be available at http://localhost:5173

---

## 👤 Contact

Radheyshyam MCA Student @ GGSIPU (C-DAC Noida) Noida, Uttar Pradesh
E-mail : radheyshyam0987654@gmail.com