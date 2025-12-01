import { useEffect, useState } from "react";
import { getDepartments, deleteDepartment } from "../../api/departmentsService";
import { Link, useNavigate } from "react-router-dom";

export default function DepartmentsPage() {
	const [items, setItems] = useState<any[]>([]);
	const navigate = useNavigate();

	useEffect(() => {
		load();
	}, []);

	async function load() {
		const res = await getDepartments(1, 20);
		setItems(res.result.items || []);
	}

	async function remove(id: string) {
		if (!confirm("Delete department?")) return;
		await deleteDepartment(id);
		load();
	}

	return (
		<div style={{ padding: 20 }}>
			<h2>Departments</h2>
			<button onClick={() => navigate("/departments/new")}>Create Department</button>

			<ul>
				{items.map((d) => (
					<li key={d.id}>
						<Link to={`/departments/${d.id}`}>{d.name}</Link>{" "}
						<button onClick={() => navigate(`/departments/${d.id}/edit`)}>Edit</button>{" "}
						<button onClick={() => remove(d.id)}>Delete</button>
					</li>
				))}
			</ul>
		</div>
	);
}
