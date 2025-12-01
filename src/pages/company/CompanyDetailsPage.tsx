import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCompanyDetails } from "../../api/companiesService";

export default function CompanyDetailsPage() {
	const { id } = useParams();
	const [data, setData] = useState<any>();

	useEffect(() => {
		load();
	}, []);

	async function load() {
		const res = await getCompanyDetails(id!);
		setData(res.result);
	}

	if (!data) return <div>Loading...</div>;

	return (
		<div style={{ padding: 20 }}>
			<h2>Company: {data.name}</h2>

			<h3>CEO</h3>
			{data.ceo ? <div>{data.ceo.name}</div> : <div>No CEO</div>}

			<h3>Departments</h3>
			<ul>
				{(data.departments || []).map((d: any) => (
					<li key={d.id}>{d.name}</li>
				))}
			</ul>
		</div>
	);
}
