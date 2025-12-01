import { useEffect, useState } from "react";
import { getCompanies, deleteCompany } from "../../api/companiesService";
import { Link, useNavigate } from "react-router-dom";

export default function CompaniesPage() {
	const [items, setItems] = useState<any[]>([]);
	const navigate = useNavigate();

	useEffect(() => {
		load();
	}, []);

	async function load() {
		const res = await getCompanies(1, 20);
		setItems(res.result.items || []);
	}

	async function remove(id: string) {
		if (!confirm("Delete company?")) return;
		await deleteCompany(id);
		load();
	}

	return (
		<div style={{ padding: 20 }}>
			<h2>Companies</h2>
			<button onClick={() => navigate("/companies/new")}>Create Company</button>

			<ul>
				{items.map((c) => (
					<li key={c.id}>
						<Link to={`/companies/${c.id}`}>{c.name}</Link>{" "}
						<button onClick={() => navigate(`/companies/${c.id}/edit`)}>Edit</button>{" "}
						<button onClick={() => remove(c.id)}>Delete</button>
					</li>
				))}
			</ul>
		</div>
	);
}
