// client/src/api.js

// The BASE_URL should point to the root of your *backend API*, including the /api prefix.

//const BASE_URL = 'https://xpence-tracker-app.onrender.com/api'; // <-- CORRECTED: Added /api
// Make sure this exactly matches your Render service URL + the /api prefix you use in server.js.
// Example: https://xpence-tracker-app.onrender.com/api
export const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';
// <-- CORRECTED: Added /api


export async function getTransactions() {
  const res = await fetch(`${BASE_URL}/transactions`); 
  // It's good practice to parse the JSON and check for a 'success' or 'data' property
  // if your backend consistently wraps responses.
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to fetch transactions');
  }
  // Assuming your backend response is { success: true, count: X, data: [...] }
  return data; // <--- IMPORTANT: Access the actual array
}

export async function addTransaction(transaction) {
  const res = await fetch(`${BASE_URL}/transactions`, { 
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(transaction),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to add transaction');
  }
  return data.data; // Assuming your backend returns { success: true, data: newTransaction }
}


export const deleteTransaction = async (id) => {
  // Use the consistent BASE_URL for consistency and correctness
  const res = await fetch(`${BASE_URL}/transactions/${id}`, {
    method: 'DELETE',
  });

  const data = await res.json(); // Even for DELETE, backend might send a response
  if (!res.ok) {
    throw new Error(data.message || 'Failed to delete transaction');
  }
  return true; // Or return data if your backend sends a confirmation message
};

