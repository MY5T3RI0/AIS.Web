import { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../../api/employeesService";
import { Link, useNavigate } from "react-router-dom";

export default function EmployeesPage() {
	const [items, setItems] = useState<any[]>([]);
	const navigate = useNavigate();

	useEffect(() => {
		load();
	}, []);

	async function load() {
		const res = await getEmployees(1, 20);
		setItems(res.result.items || []);
	}

	async function remove(id: string) {
		if (!confirm("Delete employee?")) return;
		await deleteEmployee(id);
		load();
	}

	return (
		<div style={{ padding: 20 }}>
			<h2>Employees</h2>
			<button onClick={() => navigate("/employees/new")}>Create Employee</button>

			<ul>
				{items.map((e) => (
					<li key={e.id}>
						<Link to={`/employees/${e.id}`}>{e.name}</Link>{" "}
						<button onClick={() => navigate(`/employees/${e.id}/edit`)}>Edit</button>{" "}
						<button onClick={() => remove(e.id)}>Delete</button>
					</li>
				))}
			</ul>
		</div>
	);
}
