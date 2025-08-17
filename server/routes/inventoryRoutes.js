import express from 'express';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { createInventoryController, getBloodInventoryDetails, getDonars, getHospitalRecords, getInventoryController,AdminTask } from '../controllers/inventoryController.js';

const inventoryRouter = express.Router();

// Create inventory
inventoryRouter.post('/create-inventory', authMiddleware, createInventoryController);

// Get inventory (both IN and OUT for everyone)
inventoryRouter.get('/get-inventory', authMiddleware, getInventoryController);

inventoryRouter.get('/get-donars',authMiddleware,getDonars);

inventoryRouter.get('/get-hospital',authMiddleware,getHospitalRecords);

inventoryRouter.get('/get-bloodDetails',authMiddleware,getBloodInventoryDetails);

inventoryRouter.get("/admin/:type/:task", AdminTask); 
inventoryRouter.delete("/admin/:type/:task/:id", AdminTask); 
inventoryRouter.put("/admin/:type/:task/:id", AdminTask);



export default inventoryRouter;
