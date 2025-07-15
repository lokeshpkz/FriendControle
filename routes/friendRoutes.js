const express = require("express");
const router = express.Router();
const friendController = require("../controllers/friendController");

router.get("/add", friendController.addFriend);
router.get("/remove", friendController.removeFriend);

module.exports = router;