const express = require("express");
const router = express.Router();
const { getContacts, createContact, getContact, updateContact, deleteContact  } = require("./controllers/contactController");
const validToken = require("../middleware/validateTokenHandler");

router.use(validToken)
router.route("/").get(getContacts).post(createContact);;
router.route("/:id").get(getContact).put(updateContact).delete(deleteContact);


module.exports = router;