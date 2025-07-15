function encodeVarint(num) {
  const bytes = [];
  do {
    let temp = num & 0x7F;
    num >>>= 7;
    if (num) temp |= 0x80;
    bytes.push(temp);
  } while (num);
  return Buffer.from(bytes).toString("hex");
}

module.exports = { encodeVarint };