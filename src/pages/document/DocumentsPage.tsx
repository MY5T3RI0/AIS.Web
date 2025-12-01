import { useEffect, useState } from "react";
import { getDocuments, deleteDocument } from "../../api/documentsService";
import { Link, useNavigate } from "react-router-dom";
import { Document } from "../../models/Document";

export default function DocumentsPage() {
	const [docs, setDocs] = useState<Document[]>([]);
	const navigate = useNavigate();

	useEffect(() => {
		load();
	}, []);

	async function load() {
		const r = await getDocuments(1, 20);
		setDocs(r.result.items || []);
	}

	async function remove(id: string) {
		if (!confirm("Delete document?")) return;
		await deleteDocument(id);
		load();
	}

	return (
		<div style={{ padding: 20 }}>
			<h2>Documents</h2>
			<button onClick={() => navigate("/documents/new")}>Create Document</button>
			<ul>
				{docs.map((d) => (
					<li key={d.id}>
						<Link to={`/documents/${d.id}`}>{d.title}</Link>{" "}
						<button onClick={() => navigate(`/documents/${d.id}/edit`)}>Edit</button>{" "}
						<button onClick={() => remove(d.id)}>Delete</button>
					</li>
				))}
			</ul>
		</div>
	);
}
