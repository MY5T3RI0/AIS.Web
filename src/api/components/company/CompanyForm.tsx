import { useState } from "react";
import {
	Company,
	CreateCompanyRequest,
	UpdateCompanyRequest,
} from "../../../models/Company";

import { Employee } from "../../../models/Employee";

interface Props {
	initialData?: Company;
	mode: "create" | "edit";
	employees?: Employee[];
	onSubmit: (data: CreateCompanyRequest | UpdateCompanyRequest) => Promise<void>;
}

export default function CompanyForm({
	initialData,
	mode,
	employees = [],
	onSubmit
}: Props) {
	const [name, setName] = useState(initialData?.name || "");
	const [ceo, setCeo] = useState<Employee | undefined>(initialData?.ceo);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (mode === "create") {
			return await onSubmit({ name });
		}

		// Update — отправляем только id CEO
		const payload: UpdateCompanyRequest = {
			id: initialData!.id,
			name,
			ceoId: ceo?.id
		};

		await onSubmit(payload);
	};

	return (
		<form onSubmit={handleSubmit}>
			<h2>{mode === "create" ? "Создание компании" : "Редактирование компании"}</h2>

			<label>Название:</label>
			<input value={name} onChange={e => setName(e.target.value)} required />

			{mode === "edit" && (
				<>
					<h3>CEO</h3>
					<select
						value={ceo?.id || ""}
						onChange={e => {
							const selected = employees.find(emp => emp.id === e.target.value);
							setCeo(selected);
						}}
					>
						<option value="">-- Выберите CEO --</option>
						{employees.map(emp => (
							<option key={emp.id} value={emp.id}>
								{emp.name} ({emp.jobTitle})
							</option>
						))}
					</select>
				</>
			)}

			<button type="submit">💾 Сохранить</button>
		</form>
	);
}
