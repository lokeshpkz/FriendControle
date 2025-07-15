const crypto = require("crypto");
const { KEY, IV } = require("../config/constants");

function encryptAPI(hexString) {
  const plain = Buffer.from(hexString, "hex");
  const cipher = crypto.createCipheriv("aes-128-cbc", KEY, IV);
  return Buffer.concat([cipher.update(plain), cipher.final()]);
}

module.exports = { encryptAPI };