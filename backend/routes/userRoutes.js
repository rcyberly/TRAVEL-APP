const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authGuard = require("../middleware/authMiddleware");
const roleGuard = require("../middleware/roleMiddleware");
const { Admin } = require("mongodb");

router.post("/", authGuard,roleGuard(["Admin"]),userController.createUser);
router.get("/", authGuard,roleGuard(["Admin"]),userController.getAllUsers);
router.put("/role",authGuard,roleGuard(["Admin"]),userController.updateUserRole);
router.delete("/:id",authGuard,roleGuard(["Admin"]),userController.deleteUser);

module.exports = router;
