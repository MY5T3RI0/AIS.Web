import React from "react";
import { Link } from "react-router-dom";
import { Document } from "../../../models/Document";

export default function DocumentList({ items }: { items: Document[] }) {
	return (
		<ul>
			{items.map((d) => (
				<li key={d.id}>
					<Link to={`/documents/${d.id}`}>{d.title}</Link>
				</li>
			))}
		</ul>
	);
}
