const CryptoJS = require("crypto-js");
const { encryptDES, decryptDES } = require("../utils/des");
const { generateRSAKeys, encryptRSA, decryptRSA } = require("../utils/rsa");

// ── AES ──
exports.encryptAES = (req, res) => {
  try {
    const { text, key } = req.body;
    const encrypted = CryptoJS.AES.encrypt(text, key).toString();
    res.json({ success: true, result: encrypted });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.decryptAES = (req, res) => {
  try {
    const { text, key } = req.body;
    const bytes = CryptoJS.AES.decrypt(text, key);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    res.json({ success: true, result: decrypted });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── DES ──
exports.encryptDES = (req, res) => {
  try {
    const { text, key } = req.body;
    if (!text || !key) return res.status(400).json({ success: false, message: "Text and key required" });
    if (key.length < 8) return res.status(400).json({ success: false, message: "DES key must be at least 8 characters" });
    const result = encryptDES(text, key.substring(0, 8));
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.decryptDES = (req, res) => {
  try {
    const { text, key } = req.body;
    if (!text || !key) return res.status(400).json({ success: false, message: "Text and key required" });
    if (key.length < 8) return res.status(400).json({ success: false, message: "DES key must be at least 8 characters" });
    const result = decryptDES(text, key.substring(0, 8));
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── RSA ──
exports.generateRSAKeys = (req, res) => {
  try {
    const keys = generateRSAKeys();
    res.json({ success: true, publicKey: keys.publicKey, privateKey: keys.privateKey });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.encryptRSA = (req, res) => {
  try {
    const { text, publicKey } = req.body;
    if (!text || !publicKey) return res.status(400).json({ success: false, message: "Text and publicKey required" });
    const result = encryptRSA(text, publicKey);
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.decryptRSA = (req, res) => {
  try {
    const { text, privateKey } = req.body;
    if (!text || !privateKey) return res.status(400).json({ success: false, message: "Text and privateKey required" });
    const result = decryptRSA(text, privateKey);
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};