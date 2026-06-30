const NodeRSA = require("node-rsa");

const generateRSAKeys = () => {
  const key = new NodeRSA({ b: 512 });
  return {
    publicKey: key.exportKey("public"),
    privateKey: key.exportKey("private"),
  };
};

const encryptRSA = (text, publicKey) => {
  const key = new NodeRSA();
  key.importKey(publicKey, "public");
  return key.encrypt(text, "base64");
};

const decryptRSA = (cipherText, privateKey) => {
  const key = new NodeRSA();
  key.importKey(privateKey, "private");
  return key.decrypt(cipherText, "utf8");
};

module.exports = { generateRSAKeys, encryptRSA, decryptRSA };