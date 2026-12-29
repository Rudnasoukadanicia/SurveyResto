import express from 'express';

import { dashboardPage, loginAdmin, loginPage, logoutAdmin } from '../controllers/adminControl.js';

import authAdmin from '../middleware/authAdmin.js';

const router = express.Router();

router.get('/dashboard', authAdmin, dashboardPage);
router.get('/login', loginPage);
router.post('/login', loginAdmin);
router.post('/logout', logoutAdmin);

export default router;