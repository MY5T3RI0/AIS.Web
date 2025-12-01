import { useState } from "react";
import { Document, CreateDocumentRequest, UpdateDocumentRequest } from "../../../models/Document";

interface Props {
	initialData?: Document;
	mode: "create" | "edit";
	onSubmit: (data: CreateDocumentRequest | UpdateDocumentRequest) => Promise<void>;
}

export default function DocumentForm({ initialData, mode, onSubmit }: Props) {
	const [title, setTitle] = useState(initialData?.title || "");
	const [status, setStatus] = useState<number>(initialData?.status ?? 0);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (mode === "create") {
			return await onSubmit({ title, status });
		}

		await onSubmit({
			id: initialData!.id,
			title,
			status,
			haveBody: false // как в старом коде
		});
	};

	return (
		<form onSubmit={handleSubmit}>
			<h2>{mode === "create" ? "Создание документа" : "Редактирование документа"}</h2>

			<label>Title</label>
			<input value={title} onChange={e => setTitle(e.target.value)} required />

			<label>Status</label>
			<input type="number" value={status} onChange={e => setStatus(Number(e.target.value))} />

			<button type="submit">💾 Сохранить</button>
		</form>
	);
}
