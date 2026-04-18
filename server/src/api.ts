import { Router } from 'express'
import db from './db'

const router = Router();

router.get('/', (req, res) => res.json({ info: 'The API for FavLinks' }));

// get links
router.get('/links', async (req, res) => {
    try {
        const links = await db.getLinks();
        res.status(200).json(links);
    } catch (error) {
        console.error('Error fetching links:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// get link by id
router.get('/links/:id', async (req, res) => {
    const id = parseInt(req.params.id as string);
    if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid link ID' });
        return;
    }

    try {
        const link = await db.getLinkById(id);
        if (!link) {
            res.status(404).json({ error: 'Link not found' });
            return;
        }
        res.status(200).json(link);
    } catch (error) {
        console.error('Error fetching link:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// create link
router.post('/links', async (req, res) => {
    const { name, url } = req.body;
    if (!name || !url) {
        res.status(400).json({ error: 'Name and URL are required' });
        return;
    }

    try {
        const link = await db.createLink(name, url);
        res.status(201).json(link);
    } catch (error) {
        console.error('Error creating link:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// update link
router.put('/links/:id', async (req, res) => {
    const { name, url } = req.body;
    if (!name || !url) {
        res.status(400).json({ error: 'Name and URL are required' });
        return;
    }

    const id = parseInt(req.params.id as string);
    if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid link ID' });
        return;
    }

    try {
        await db.updateLink(id, name, url);
        res.status(200).send(`Link modified with ID: ${id}`);
    } catch (error) {
        console.error('Error updating link:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// delete link
router.delete('/links/:id', async (req, res) => {
    const id = parseInt(req.params.id as string);
    if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid link ID' });
        return;
    }

    try {
        await db.deleteLink(id);
        res.status(200).send(`Link deleted with ID: ${id}`);
    } catch (error) {
        console.error('Error deleting link:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

router.use((req, res) => res.status(404).json({ error: 'Not Found' }));

export default router;
