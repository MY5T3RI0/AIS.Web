import { useState } from "react";
import { Employee, CreateEmployeeRequest, UpdateEmployeeRequest } from "../../../models/Employee";
import { Department } from "../../../models/Department";

interface Props {
	initialData?: Employee;
	mode: "create" | "edit";
	departments?: Department[];
	onSubmit: (data: CreateEmployeeRequest | UpdateEmployeeRequest) => Promise<void>;
}

export default function EmployeeForm({ initialData, mode, departments = [], onSubmit }: Props) {
	const [name, setName] = useState(initialData?.name || "");
	const [jobTitle, setJobTitle] = useState(initialData?.jobTitle || "");
	const [departmentId, setDepartmentId] = useState(initialData?.departmentId || "");

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (mode === "create") {
			return await onSubmit({
				name,
				jobTitle,
				departmentId
			} as CreateEmployeeRequest);
		}

		const payload: UpdateEmployeeRequest = {
			id: initialData!.id,
			name,
			jobTitle,
			departmentId
		};

		await onSubmit(payload);
	};

	return (
		<form onSubmit={handleSubmit}>
			<h2>{mode === "create" ? "Создание сотрудника" : "Редактирование сотрудника"}</h2>

			<label>Имя:</label>
			<input value={name} onChange={e => setName(e.target.value)} required />

			<label>Должность:</label>
			<input value={jobTitle} onChange={e => setJobTitle(e.target.value)} />

			<label>Подразделение:</label>
			<select value={departmentId} onChange={e => setDepartmentId(e.target.value)}>
				<option value="">-- None --</option>
				{departments.map(d => (
					<option key={d.id} value={d.id}>
						{d.name}
					</option>
				))}
			</select>

			<button type="submit">💾 Сохранить</button>
		</form>
	);
}
