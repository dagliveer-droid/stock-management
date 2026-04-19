import { Router } from "express";
import {
  createItem,
  deleteItem,
  getInventoryDashboard,
  getInventoryList,
  getInventoryMeta,
  updateItem,
} from "../controllers/inventory-controller.js";

const inventoryRouter = Router();

inventoryRouter.get("/meta", getInventoryMeta);
inventoryRouter.get("/dashboard", getInventoryDashboard);
inventoryRouter.get("/", getInventoryList);
inventoryRouter.post("/", createItem);
inventoryRouter.put("/:itemId", updateItem);
inventoryRouter.delete("/:itemId", deleteItem);

export default inventoryRouter;
