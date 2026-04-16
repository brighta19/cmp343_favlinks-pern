import { Trash } from "lucide-react";

type TableProps = {
    links: Link[]
    onDeleteLink: (link: Link) => void
}

function Table(props: TableProps) {
    const onDelete = (link: Link) => {
        const ok = confirm(`This will delete the link "${link.name}".`);
        if (ok) {
            props.onDeleteLink(link)
        }
    }

    const rows = props.links.map((link: Link) => (
        <tr key={link.id}>
            <td className="text-left p-2">{link.name}</td>
            <td className="text-left p-2">
                <a href={link.url} target="_blank" rel="noreferrer" className="underline">{link.url}</a>
            </td>
            <td>
                <button
                    type="button"
                    className="p-2 rounded hover:bg-black/20 transition-colors cursor-pointer"
                    aria-label={`Delete ${link.name}`}
                    onClick={() => onDelete(link)}
                >
                    <Trash />
                </button>
            </td>
        </tr>
    ));

    return (
        <table className="w-full text-white max-w-md mx-auto">
            <thead>
                <tr className="text-left">
                    <th className="py-2">Link Name</th>
                    <th className="py-2">Link URL</th>
                </tr>
            </thead>
            <tbody>
                {rows}
            </tbody>
        </table>
    );
}

export default Table;
