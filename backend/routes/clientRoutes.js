import express from 'express';
import {
  getPublicClients,
  getAllClientsAdmin,
  createClient,
  updateClient,
  deleteClient,
} from '../controllers/clientController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getPublicClients);
router.get('/admin/all', protectAdmin, getAllClientsAdmin);
router.post('/', protectAdmin, createClient);
router.put('/:id', protectAdmin, updateClient);
router.delete('/:id', protectAdmin, deleteClient);

export default router;
