import CompanyForm from "../../api/components/company/CompanyForm";
import { createCompany } from "../../api/companiesService";
import { useNavigate } from "react-router-dom";
import { CreateCompanyRequest } from "../../models/Company";

export default function CompanyCreatePage() {
	const navigate = useNavigate();

	return (
		<CompanyForm
			mode="create"
			onSubmit={async data => {
				await createCompany(data as CreateCompanyRequest);
				navigate("/companies");
			}}
		/>
	);
}
