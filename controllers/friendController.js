const axios = require("axios");
const { FREEFIRE_VERSION } = require("../config/constants");
const { encryptAPI } = require("../utils/crypto");
const { encodeVarint } = require("../utils/encoder");
const { fetchJWT } = require("../utils/jwt");

const headers = {
  "Content-Type": "application/x-www-form-urlencoded",
  "X-GA": "v1 1",
  "ReleaseVersion": FREEFIRE_VERSION,
  "Accept-Encoding": "gzip, deflate, br",
  "Accept-Language": "en-GB,en-US;q=0.9,en;q=0.8",
  "User-Agent": "Free%20Fire/2019117061 CFNetwork/1399 Darwin/22.1.0",
  "Connection": "keep-alive",
  "X-Unity-Version": "2018.4.11f1",
  Accept: "/"
};

exports.addFriend = async (req, res) => {
  const { id } = req.query;
  if (!id) return res.status(400).json({ error: "Missing target ID" });

  try {
    const jwt = await fetchJWT();
    const idEncoded = encodeVarint(parseInt(id));
    const data0 = "08c8b5cfea1810" + idEncoded + "18012008";
    const encrypted = encryptAPI(data0);

    const response = await axios.post(
      "https://client.ind.freefiremobile.com/RequestAddingFriend",
      encrypted,
      {
        headers: {
          ...headers,
          Authorization: `Bearer ${jwt}`
        },
        responseType: "text",
        httpsAgent: new (require("https").Agent)({ rejectUnauthorized: false })
      }
    );

    return res.status(200).json({ message: "Friend request sent successfully!" });
  } catch (err) {
    return res.status(500).json({ error: `Friend request failed: ${err.message}` });
  }
};

exports.removeFriend = async (req, res) => {
  const { id } = req.query;
  if (!id) return res.status(400).json({ error: "Missing target ID" });

  try {
    const jwt = await fetchJWT();
    const idEncoded = encodeVarint(parseInt(id));
    const data0 = "08c8b5cfea1810" + idEncoded + "18012008";
    const encrypted = encryptAPI(data0);

    const response = await axios.post(
      "https://client.ind.freefiremobile.com/RemoveFriend",
      encrypted,
      {
        headers: {
          ...headers,
          Authorization: `Bearer ${jwt}`
        },
        responseType: "text",
        httpsAgent: new (require("https").Agent)({ rejectUnauthorized: false })
      }
    );

    return res.status(200).json({ message: "Friend removed successfully!" });
  } catch (err) {
    return res.status(500).json({ error: `Friend remove failed: ${err.message}` });
  }
};