import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getEmployeeDetails } from "../../api/employeesService";

export default function EmployeeDetailsPage() {
	const { id } = useParams();
	const [data, setData] = useState<any>();

	useEffect(() => {
		load();
	}, []);

	async function load() {
		const res = await getEmployeeDetails(id!);
		setData(res.result);
	}

	if (!data) return <div>Loading...</div>;

	return (
		<div style={{ padding: 20 }}>
			<h2>Employee: {data.name}</h2>

			<h3>Job Title</h3>
			<p>{data.jobTitle || "No job title"}</p>

			<h3>Department</h3>
			{data.department ? <div>{data.department.name}</div> : <div>No department</div>}
		</div>
	);
}
