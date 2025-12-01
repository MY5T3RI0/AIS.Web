import React from "react";
import { DocumentProperty } from "../../../models/Property";

interface Props {
	items: DocumentProperty[];
	onEdit: (p: DocumentProperty) => void;
	onDelete: (id: string) => void;
}

export default function PropertyList({ items, onEdit, onDelete }: Props) {
	return (
		<ul>
			{items.map((p) => (
				<li key={p.id}>
					{p.title} = {p.value}
					<button onClick={() => onEdit(p)}>✏</button>
					<button onClick={() => p.id && onDelete(p.id)}>🗑</button>
				</li>
			))}
		</ul>
	);
}
