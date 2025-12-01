import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import EmployeeForm from "../../api/components/employee/EmployeeForm";
import { getEmployeeDetails, updateEmployee } from "../../api/employeesService";
import { getDepartments } from "../../api/departmentsService";
import { UpdateEmployeeRequest } from "../../models/Employee";

export default function EmployeeEditPage() {
	const { id } = useParams();
	const navigate = useNavigate();
	const [employee, setEmployee] = useState<any>(null);
	const [departments, setDepartments] = useState<any[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function load() {
			const [employeeRes, departmentsRes] = await Promise.all([
				getEmployeeDetails(id!),
				getDepartments(1, 100)
			]);

			setEmployee(employeeRes.result);
			setDepartments(departmentsRes.result.items || []);
			setLoading(false);
		}

		load();
	}, [id]);

	if (loading) return <div>Загрузка...</div>;

	return (
		<EmployeeForm
			mode="edit"
			initialData={employee}
			departments={departments}
			onSubmit={async data => {
				await updateEmployee(data as UpdateEmployeeRequest);
				navigate("/employees");
			}}
		/>
	);
}
