import React, { useState, useEffect } from "react";
import "../styles/Project.css";
import { CiCirclePlus } from "react-icons/ci";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
  ResponsiveContainer,
} from "recharts";
import Mypiechart from "../component/Mypiechart.jsx";

const Project = () => {
  const margin = { top: 20, right: 30, left: 20, bottom: 20 };

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [transactionType, setTransactionType] = useState("Expense");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (e) => {
    e.preventDefault();

    if (!transactionType || !amount || !date || !category) {
      setError("Please fill all required fields");
      return;
    }

    const newTransaction = {
      type: transactionType,
      amount,
      date,
      category,
      notes,
    };
    setTransactions([...transactions, newTransaction]);

    setAmount("");
    setDate("");
    setCategory("");
    setNotes("");

    setError("");
  };

  const handleDelete = (index) => {
    const newTransactions = [...transactions];
    newTransactions.splice(index, 1);
    setTransactions(newTransactions);
  };

  const barData = [
    {
      name: "Income",
      uv: transactions
        .filter((t) => t.type === "Income")
        .reduce((sum, t) => sum + Number(t.amount), 0),
    },
    {
      name: "Expense",
      uv: transactions
        .filter((t) => t.type === "Expense")
        .reduce((sum, t) => sum + Number(t.amount), 0),
    },
  ];

  return (
    <>
      <div className="top">
        <h3>Personal Finance Tracker</h3>
      </div>

      <div className="page-wrapper">
        <div className="side-bar">
          <div className="add">
            <CiCirclePlus className="icon" /> Add Transaction
          </div>

          <div className="inner">
            <div>
              <label>Transaction Type</label>
            </div>
            <div className="select">
              <select
                id="select"
                value={transactionType}
                onChange={(e) => setTransactionType(e.target.value)}
                required
              >
                <option>Expense</option>
                <option>Income</option>
              </select>
            </div>

            <div className="amount">
              <label>Amount</label>
              <div className="text">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                />
              </div>
            </div>

            <div className="dates">
              <label>Date</label>
              <div className="date">
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="options">
              <label>Category</label>
              <div className="option">
                <select
                  id="opt"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                >
                  <option disabled value="">
                    Select Category
                  </option>
                  <option>Salary</option>
                  <option>Freelance</option>
                  <option>Food</option>
                  <option>Rent</option>
                  <option>Utilities</option>
                  <option>Entertainment</option>
                </select>
              </div>
            </div>

            <div className="note">
              <label>Notes</label>
              <div className="text">
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional notes"
                />
              </div>

              <div className="btn">
                <button onClick={handleAddTransaction}>Add Transaction</button>
              </div>
            </div>
          </div>

          <div className="texts">
            <h3>Add a New Category</h3>
          </div>

          <div className="text1">
            <label>Name</label>
            <div className="textwrapper">
              <div className="text2">
                <input type="text" />
              </div>
              <div className="button">
                <button>Add Category</button>
              </div>
            </div>
          </div>
        </div>

        <div className="right-content">
          <div className="refine-container">
            <h3>Refine Your Transactions</h3>
            <div className="filter-row">
              <div className="filter-box">
                <label>Select Category</label>
                <select>
                  <option>All</option>
                  <option>Salary</option>
                  <option>Freelance</option>
                  <option>Food</option>
                  <option>Rent</option>
                  <option>Utilities</option>
                  <option>Entertainment</option>
                </select>
              </div>

              <div className="filter-box">
                <label>From Date</label>
                <input type="date" />
              </div>

              <div className="filter-box">
                <label>To Date</label>
                <input type="date" />
              </div>
            </div>
          </div>

          <div className="chart-container">
            <div className="chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={margin}>
                  <CartesianGrid stroke="#C9B59C" strokeDasharray="5 5" />
                  <XAxis dataKey="name" stroke="#94744cff" />
                  <YAxis stroke="#94744cff" />
                  <Tooltip />
                  <Bar dataKey="uv" barSize={50}>
                    {barData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.name === "Income" ? "#4caf50" : "#f44336"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="piechart">
              <Mypiechart data={transactions} />
            </div>
          </div>

          <div className="transaction-wrapper">
            <div className="transactions-container">
              <h3>Transaction History</h3>
              <table className="transaction-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Category</th>
                    <th>Notes</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="no-transaction">
                        {error ? error : "No transaction found"}
                      </td>
                    </tr>
                  ) : (
                    transactions.map((t, index) => (
                      <tr key={index}>
                        <td>{t.date}</td>
                        <td
                          className={t.type === "Income" ? "income" : "expense"}
                        >
                          {t.type}
                        </td>
                        <td>₦{t.amount}</td>
                        <td>{t.category}</td>
                        <td>{t.notes || "-"}</td>
                        <td>
                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(index)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Project;
