import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getDocumentDetails } from "../../api/documentsService";
import { Document } from "../../models/Document";
import { DocumentProperty, PropertyType } from "../../models/Property";
import { downloadDocumentBody } from "../../api/documentsService";

export default function DocumentDetailsPage() {
	const { id } = useParams();
	const [data, setData] = useState<Document>();

	useEffect(() => {
		load();
	}, []);

	async function load() {
		const res = await getDocumentDetails(id!);
		setData(res.result);
	}

	if (!data) return <div>Loading...</div>;

	return (
		<div style={{ padding: 20 }}>
			<h2>Document: {data.title}</h2>
			<div>Status: {data.status}</div>

			<hr />
			<h3>📎 Properties</h3>
			{(!data.properties || data.properties.length === 0) ? (
				<p>Нет свойств</p>
			) : (
				<table border={1} cellPadding={5}>
					<thead>
						<tr>
							<th>Название</th>
							<th>Тип</th>
							<th>Значение</th>
							<th>Обязательно</th>
							<th>Порядок</th>
						</tr>
					</thead>
					<tbody>
						{data.properties.map((p: DocumentProperty) => (
							<tr key={p.id}>
								<td>{p.title}</td>
								<td>{PropertyType[p.type]}</td>
								<td>{renderPropertyValue(p)}</td>
								<td>{p.isRequired ? "✔" : ""}</td>
								<td>{p.order}</td>
							</tr>
						))}
					</tbody>
				</table>
			)}
			<hr />
			{data.haveBody && (
				<button onClick={async () => {
					const res = await downloadDocumentBody(data.id);
					const url = window.URL.createObjectURL(new Blob([res.data]));
					const a = document.createElement("a");
					a.href = url;
					a.download = res.data.fileDownloadName + ".pdf";
					a.click();
				}}>
					📎 Скачать файл
				</button>
			)}
		</div>
	);
}

// 🧠 Рендерим значение свойства с учётом типа
function renderPropertyValue(p: DocumentProperty) {
	switch (p.type) {
		case PropertyType.Boolean:
			return p.value ? "Да" : "Нет";
		case PropertyType.Date:
			return p.value
				? new Date(p.value as string).toLocaleDateString()
				: "";
		case PropertyType.List:
			return (p.value as string[])?.join(", ");
		default:
			return String(p.value ?? "");
	}
}
