import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import CompanyForm from "../../api/components/company/CompanyForm";
import { getCompanyDetails, updateCompany } from "../../api/companiesService";
import { getEmployees } from "../../api/employeesService";
import { UpdateCompanyRequest } from "../../models/Company";

export default function CompanyEditPage() {
	const { id } = useParams();
	const navigate = useNavigate();

	const [company, setCompany] = useState<any>(null);
	const [employees, setEmployees] = useState<any[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function load() {
			try {
				const [companyRes, employeesRes] = await Promise.all([
					getCompanyDetails(id!),
					getEmployees(1, 100) // Загружаем список всех сотрудников
				]);

				setCompany(companyRes.result);
				setEmployees(employeesRes.result.items || []);
			} finally {
				setLoading(false);
			}
		}

		load();
	}, [id]);

	if (loading) return <div>Загрузка...</div>;
	if (!company) return <div>Компания не найдена</div>;

	return (
		<CompanyForm
			mode="edit"
			initialData={company}
			employees={employees}
			onSubmit={async (data) => {
				await updateCompany(data as UpdateCompanyRequest);
				navigate("/companies");
			}}
		/>
	);
}
