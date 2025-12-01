import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getDepartmentDetails } from "../../api/departmentsService";

export default function DepartmentDetailsPage() {
	const { id } = useParams();
	const [data, setData] = useState<any>();

	useEffect(() => {
		load();
	}, []);

	async function load() {
		const res = await getDepartmentDetails(id!);
		setData(res.result);
	}

	if (!data) return <div>Loading...</div>;

	return (
		<div style={{ padding: 20 }}>
			<h2>Department: {data.name}</h2>

			<h3>Supervisor</h3>
			{data.supervisor ? <div>{data.supervisor.name}</div> : <div>No supervisor</div>}

			<h3>Employees</h3>
			<ul>
				{(data.employees || []).map((e: any) => (
					<li key={e.id}>{e.name}</li>
				))}
			</ul>

			<h3>Company</h3>
			{data.company ? <div>{data.company.name}</div> : <div>No company</div>}
		</div>
	);
}
