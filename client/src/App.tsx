import { useEffect, useState } from 'react'
import Form from './components/Form'
import Table from './components/Table'
import './App.css'

async function fetchLinks(): Promise<Link[]> {
    try {
        const response = await fetch('/api/links');
        if (!response.ok) {
            return [];
        }
        const links: Link[] = await response.json();
        return links;
    } catch (error) {
        return [];
    }
}

async function saveLink(name: string, url: string): Promise<Link> {
    const response = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, url }),
    });
    if (!response.ok) {
        throw new Error(`Error ${response.statusText}`);
    }
    const link: Link = await response.json();
    return link;
}

async function deleteLink(id: string): Promise<void> {
    const response = await fetch(`/api/links/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) {
        throw new Error(`Error ${response.statusText}`);
    }
}

function App() {
    const [favLinks, setFavLinks] = useState<Link[]>([]);

    useEffect(() => {
        fetchLinks()
            .then(links => setFavLinks(links))
            .catch(error => {
                console.error('Error fetching links:', error);
                alert('Failed to fetch links. Please try again.');
            });
    }, []);

    const handleNewSubmission = async (link: Link) => {
        try {
            const newLink = await saveLink(link.name, link.url);
            setFavLinks([...favLinks, newLink]);
        } catch (error) {
            console.error('Error saving link:', error);
            alert('Failed to save link. Please try again.');
        }
    }

    const handleDeleteLink = async (link: Link) => {
        try {
            await deleteLink(link.id);
            setFavLinks(favLinks.filter(otherLink => otherLink !== link));
        } catch (error) {
            console.error('Error deleting link:', error);
            alert('Failed to delete link. Please try again.');
        }
    }

    return (
        <main className="m-40">
            <h1 className="text-6xl font-bold text-center text-white my-4">My Favorite Links</h1>

            <Form onNewSubmission={handleNewSubmission} />

            <Table links={favLinks} onDeleteLink={handleDeleteLink} />
        </main>
    )
}

export default App
