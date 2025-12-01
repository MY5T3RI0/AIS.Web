import { useState } from "react";
import { DocumentProperty, PropertyType } from "../../../models/Property";

interface Props {
	initialData?: DocumentProperty;
	mode: "create" | "edit";
	onSubmit: (data: DocumentProperty) => Promise<void>;
}

export default function PropertyForm({ initialData, mode, onSubmit }: Props) {
	const [title, setTitle] = useState(initialData?.title || "");
	const [value, setValue] = useState<any>(initialData?.value || "");
	const [type, setType] = useState<PropertyType>(initialData?.type ?? PropertyType.String);
	const [isRequired, setIsRequired] = useState<boolean>(initialData?.isRequired ?? false);
	const [order, setOrder] = useState<number>(initialData?.order ?? 0);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		await onSubmit({
			...initialData,
			title,
			value,
			type,
			documentId: initialData?.documentId!,
			isRequired,
			order
		});
	};

	return (
		<form onSubmit={handleSubmit}>
			<h3>{mode === "create" ? "Добавить свойство" : "Редактировать свойство"}</h3>

			<label>Название</label>
			<input value={title} onChange={e => setTitle(e.target.value)} />

			<label>Тип</label>
			<select value={type} onChange={e => setType(Number(e.target.value))}>
				<option value={PropertyType.String}>String</option>
				<option value={PropertyType.Numeric}>Numeric</option>
				<option value={PropertyType.Boolean}>Boolean</option>
				<option value={PropertyType.Date}>Date</option>
				<option value={PropertyType.List}>List</option>
			</select>

			<label>Значение</label>
			<input value={value} onChange={e => setValue(e.target.value)} />

			<label>
				<input type="checkbox" checked={isRequired} onChange={e => setIsRequired(e.target.checked)} />
				Обязательно
			</label>

			<label>Порядок</label>
			<input type="number" value={order} onChange={e => setOrder(Number(e.target.value))} />

			<button type="submit">💾 Сохранить</button>
		</form>
	);
}
