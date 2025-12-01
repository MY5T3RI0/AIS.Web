import DepartmentForm from "../../api/components/department/DepartmentForm";
import { createDepartment } from "../../api/departmentsService";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCompanies } from "../../api/companiesService";
import { CreateDepartmentRequest } from "../../models/Department";

export default function DepartmentCreatePage() {
	const navigate = useNavigate();
	const [companies, setCompanies] = useState<any[]>([]);

	useEffect(() => {
		async function load() {
			const res = await getCompanies(1, 100);
			setCompanies(res.result.items || []);
		}
		load();
	}, []);

	return (
		<DepartmentForm
			mode="create"
			companies={companies}
			onSubmit={async data => {
				await createDepartment(data as CreateDepartmentRequest);
				navigate("/departments");
			}}
		/>
	);
}
