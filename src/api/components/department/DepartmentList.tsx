import React from "react";
import { Link } from "react-router-dom";

export default function DepartmentList({ items }: { items: any[] }) {
	return (
		<ul>
			{items.map((d) => (
				<li key={d.id}>
					<Link to={`/departments/${d.id}`}>{d.name}</Link>
				</li>
			))}
		</ul>
	);
}
