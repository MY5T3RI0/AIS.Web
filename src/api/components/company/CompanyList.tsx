import React from 'react';
import { Link } from 'react-router-dom';


export default function CompanyList({ items }: { items: any[] }) {
	return (
		<ul>
			{items.map(c => (
				<li key={c.id}><Link to={`/companies/${c.id}`}>{c.name}</Link></li>
			))}
		</ul>
	);
}