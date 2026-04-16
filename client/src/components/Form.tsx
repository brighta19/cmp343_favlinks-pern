import { useState } from "react";

type FormProps = {
    onNewSubmission: (link: Link) => void
}

function Form(props: FormProps) {
    const [name, setName] = useState('')
    const [url, setUrl] = useState('')

    const handleSubmit = (e: any) => {
        e.preventDefault()

        if (!name || !url) {
            alert('Name and URL are required')
            return
        }

        const id = Date.now().toString()
        props.onNewSubmission({ id, name, url })
    }

    const handleNameChange = (e: any) => {
        setName(e.target.value)
    }

    const handleUrlChange = (e: any) => {
        setUrl(e.target.value)
    }

    return (
        <form onSubmit={handleSubmit} className="m-10 p-6 bg-black/20 border border-white/40 rounded-lg text-white max-w-md mx-auto">
            <p className="text-white text-center text-xl">Add a new link</p>

            <div>
                <label htmlFor="name">Link Name</label>
                <br />
                <input id="name" type="text" placeholder="Name" onChange={handleNameChange} className="w-full mt-2 p-2 bg-black/20 rounded-md" />
            </div>
            <div className="mt-5">
                <label htmlFor="url">Link URL</label>
                <br />
                <input id="url" type="text" placeholder="URL" onChange={handleUrlChange} className="w-full mt-2 p-2 bg-black/20 rounded-md" />
            </div>
            <br />
            <button type="submit" className="block mx-auto px-8 py-2 bg-emerald-700 cursor-pointer rounded-md">Submit</button>
        </form>
    );
}

export default Form;
