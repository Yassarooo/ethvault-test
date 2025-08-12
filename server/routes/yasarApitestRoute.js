const express = require("express");
const router = express.Router();
const { getContractInfo } = require("../controllers/yasarApitestController");

router.get("/", getContractInfo);

module.exports = router;
