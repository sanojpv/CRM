import express from "express";
import {
  createCustomer,
  listCustomers,
  getCustomer,
  updateCustomer,
  deleteCustomer
} from "../controllers/customerController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.route("/")
  .post(createCustomer)
  .get(listCustomers);

router.route("/:id")
  .get(getCustomer)
  .put(updateCustomer)
  .delete( deleteCustomer); 

export default router;
