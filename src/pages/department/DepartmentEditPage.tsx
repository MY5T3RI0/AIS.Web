import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import DepartmentForm from "../../api/components/department/DepartmentForm";
import { getDepartmentDetails, updateDepartment } from "../../api/departmentsService";
import { getEmployees } from "../../api/employeesService";
import { getCompanies } from "../../api/companiesService";
import { UpdateDepartmentRequest } from "../../models/Department";

export default function DepartmentEditPage() {
	const { id } = useParams();
	const navigate = useNavigate();
	const [department, setDepartment] = useState<any>(null);
	const [companies, setCompanies] = useState<any[]>([]);
	const [employees, setEmployees] = useState<any[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function load() {
			const [departmentRes, employeesRes, companiesRes] = await Promise.all([
				getDepartmentDetails(id!),
				getEmployees(1, 100),
				getCompanies(1, 100)
			]);

			setDepartment(departmentRes.result);
			setEmployees(employeesRes.result.items || []);
			setCompanies(companiesRes.result.items || []);
			setLoading(false);
		}

		load();
	}, [id]);

	if (loading) return <div>Загрузка...</div>;

	return (
		<DepartmentForm
			mode="edit"
			initialData={department}
			employees={employees}
			companies={companies}
			onSubmit={async data => {
				await updateDepartment(data as UpdateDepartmentRequest);
				navigate("/departments");
			}}
		/>
	);
}
