import EmployeeForm from "../../api/components/employee/EmployeeForm";
import { createEmployee } from "../../api/employeesService";
import { getDepartments } from "../../api/departmentsService";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { CreateEmployeeRequest } from "../../models/Employee";

export default function EmployeeCreatePage() {
	const navigate = useNavigate();
	const [departments, setDepartments] = useState<any[]>([]);

	useEffect(() => {
		async function load() {
			const res = await getDepartments(1, 100);
			setDepartments(res.result.items || []);
		}
		load();
	}, []);

	return (
		<EmployeeForm
			mode="create"
			departments={departments}
			onSubmit={async data => {
				await createEmployee(data as CreateEmployeeRequest);
				navigate("/employees");
			}}
		/>
	);
}
