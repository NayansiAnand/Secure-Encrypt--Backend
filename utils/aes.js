const CryptoJS = require("crypto-js");

const SECRET_KEY = "SecureCrypt123";

const encryptAES = (text) => {
    return CryptoJS.AES.encrypt(text, SECRET_KEY).toString();
};

const decryptAES = (cipherText) => {
    const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
};

module.exports = {
    encryptAES,
    decryptAES,
};