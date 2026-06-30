const express = require("express");
const router = express.Router();
const {
  encryptAES, decryptAES,
  encryptDES, decryptDES,
  generateRSAKeys, encryptRSA, decryptRSA,
} = require("../controllers/encryptionController");

router.post("/encrypt", encryptAES);
router.post("/decrypt", decryptAES);
router.post("/encrypt/des", encryptDES);
router.post("/decrypt/des", decryptDES);
router.post("/rsa/generate-keys", generateRSAKeys);
router.post("/encrypt/rsa", encryptRSA);
router.post("/decrypt/rsa", decryptRSA);

module.exports = router;