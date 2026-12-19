import express from 'express';

const router = express.Router();

router.get('/', (_request, response) => {
  response.json({ success: true, message: 'ShopSphere API is running' });
});

export default router;
