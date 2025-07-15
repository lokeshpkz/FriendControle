const axios = require("axios");
const accounts = require("../data/account.json");

async function fetchJWT(index = 0) {
  const account = accounts[index];
  if (!account || !account.uid || !account.password) {
    throw new Error("Missing UID or password in accounts.json");
  }

  const url = `https://sync-jwt.vercel.app/token?uid=${account.uid}&password=${account.password}`;

  try {
    const response = await axios.get(url);
    if (!response.data.token) throw new Error("Invalid JWT response");
    return response.data.token;
  } catch (err) {
    throw new Error("Failed to fetch JWT: " + err.message);
  }
}

module.exports = { fetchJWT };