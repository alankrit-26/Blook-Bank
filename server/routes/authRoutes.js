import express from 'express'
import {HospitalList, OrganizationList, currentUserController, registerController, totalUserCounter} from '../controllers/authController.js';
import {loginController} from '../controllers/authController.js'
import { authMiddleware } from '../middlewares/authMiddleware.js';


const router=express.Router();

//routes
router.post('/register',registerController)
router.post('/login',loginController)
router.get('/current-user',authMiddleware,currentUserController)
router.get('/total-count',authMiddleware,totalUserCounter);


router.get("/admin/hospital/:task", HospitalList); 
router.delete("/admin/hospital/:task/:id", HospitalList); 
router.put("/admin/hospital/:task/:id", HospitalList);

router.get("/admin/organization/:task", OrganizationList); 
router.delete("/admin/organization/:task/:id", OrganizationList); 
router.put("/admin/organization/:task/:id", OrganizationList);
export default router