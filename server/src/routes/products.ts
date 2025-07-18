import { Router } from 'express';
import { supabase } from '@server/db/connection';
import type { ProductTypes } from '@shared/types';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase.from('products').select('*');

    if (error) {
      res.status(500).json({ error: 'Error fetching products' });
      return;
    }

    res.json(data as ProductTypes[]);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router
