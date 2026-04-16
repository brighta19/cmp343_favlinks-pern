import { useState } from 'react'
import Form from './components/Form'
import Table from './components/Table'
import './App.css'

function getStoredFavLinks(): Link[] {
    const data = window.localStorage.getItem('favlinks')
    if (data === null) {
        return [];
    }

    try {
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
}

function storeFavLinks(links: Link[]) {
    window.localStorage.setItem('favlinks', JSON.stringify(links))
}

function App() {
    const [favLinks, setFavLinks] = useState(
        getStoredFavLinks()
    )

    const handleNewSubmission = (link: Link) => {
        const links = [...favLinks, link]

        setFavLinks(links)
        storeFavLinks(links)
    }

    const handleDeleteLink = (link: Link) => {
        const links = favLinks.filter(otherLink => otherLink !== link)

        setFavLinks(links)
        storeFavLinks(links)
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
