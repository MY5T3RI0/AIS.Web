import React from "react";
import { Link } from "react-router-dom";

export default function EmployeeList({ items }: { items: any[] }) {
	return (
		<ul>
			{items.map((e) => (
				<li key={e.id}>
					<Link to={`/employees/${e.id}`}>{e.name}</Link>
				</li>
			))}
		</ul>
	);
}
