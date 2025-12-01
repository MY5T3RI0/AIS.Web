import { useState } from "react";
import { Department, CreateDepartmentRequest, UpdateDepartmentRequest } from "../../../models/Department";
import { Employee } from "../../../models/Employee";
import { Company } from "../../../models/Company";

interface Props {
	initialData?: Department;
	mode: "create" | "edit";
	employees?: Employee[];
	companies?: Company[];
	onSubmit: (data: CreateDepartmentRequest | UpdateDepartmentRequest) => Promise<void>;
}

export default function DepartmentForm({ initialData, mode, employees = [], companies = [], onSubmit }: Props) {
	const [name, setName] = useState(initialData?.name || "");
	const [supervisor, setSupervisor] = useState<Employee | undefined>(initialData?.supervisor);
	const [company, setCompany] = useState<Company | undefined>(initialData?.company);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (mode === "create") {
			return await onSubmit({
				name,
				companyId: company?.id
			});
		}

		const payload: UpdateDepartmentRequest = {
			id: initialData!.id,
			name,
			supervisorId: supervisor?.id,
			companyId: company?.id
		};

		await onSubmit(payload);
	};

	return (
		<form onSubmit={handleSubmit}>
			<h2>{mode === "create" ? "Создание подразделения" : "Редактирование подразделения"}</h2>

			<label>Название:</label>
			<input value={name} onChange={e => setName(e.target.value)} required />

			{mode === "edit" && (
				<>
					<h3>Руководитель</h3>
					<select
						value={supervisor?.id || ""}
						onChange={e => {
							const selected = employees.find(emp => emp.id === e.target.value);
							setSupervisor(selected);
						}}
					>
						<option value="">-- None --</option>
						{employees.map(emp => (
							<option key={emp.id} value={emp.id}>
								{emp.name}
							</option>
						))}
					</select>

					<h3>Компания</h3>
					<select
						value={company?.id || ""}
						onChange={e => {
							const selected = companies.find(comp => comp.id === e.target.value);
							setCompany(selected);
						}}
					>
						<option value="">-- None --</option>
						{companies.map(c => (
							<option key={c.id} value={c.id}>
								{c.name}
							</option>
						))}
					</select>
				</>
			)}

			<button type="submit">💾 Сохранить</button>
		</form>
	);
}
