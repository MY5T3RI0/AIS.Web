import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
	getDocumentDetails,
	createDocument,
	updateDocument,
	uploadDocumentBody,
	deleteDocumentBody,
	downloadDocumentBody
} from "../../api/documentsService";
import {
	createProperty,
	updateProperty,
	deleteProperty,
} from "../../api/propertiesService";
import {
	DocumentProperty,
	PropertyType,
} from "../../models/Property";
import { DocumentStatus } from "../../models/Document";

export default function DocumentEditPage() {
	const { id } = useParams();
	const nav = useNavigate();
	const [file, setFile] = useState<File | null>(null);
	const [hasBody, setHasBody] = useState(false);
	const [previewPdf, setPreviewPdf] = useState<string | null>(null);

	const [title, setTitle] = useState("");
	const [status, setStatus] = useState<DocumentStatus>(0);
	const [properties, setProperties] = useState<DocumentProperty[]>([]);
	const [newProperty, setNewProperty] = useState<Partial<DocumentProperty>>({
		type: PropertyType.String,
		order: 1,
		isRequired: false,
	});

	useEffect(() => {
		if (id) load();
	}, [id]);

	async function load() {
		const res = await getDocumentDetails(id!);
		setTitle(res.result.title);
		setStatus(res.result.status);
		setProperties(res.result.properties || []);
		setHasBody(res.result.haveBody);
	}

	async function saveDocument() {
		if (id) {
			await updateDocument({ id, title, status, haveBody: false });
			alert("Документ обновлён");
		} else {
			const res = await createDocument({ title, status });
			alert("Документ создан");
			nav(`/documents/${res.result}/edit`);
			return;
		}
		load();
	}

	async function upload() {
		if (!file) {
			alert("Выберите файл.");
			return;
		}

		if (file.type !== "application/pdf") {
			alert("Можно загружать только PDF-файлы.");
			return;
		}

		if (hasBody) {
			if (!confirm("Тело уже существует. Удалить и загрузить новое?")) return;
			await deleteDocumentBody(id!);
		}

		await uploadDocumentBody(id!, file);
		setHasBody(true);
		alert("PDF загружен успешно");
	}


	async function download() {
		const res = await downloadDocumentBody(id!);
		const resData = await res.data.text();
		const { fileDownloadName, fileContents, contentType } = JSON.parse(resData).result;

		// Конвертация base64 → байты
		const byteCharacters = atob(fileContents);
		const byteNumbers = new Array(byteCharacters.length);

		for (let i = 0; i < byteCharacters.length; i++) {
			byteNumbers[i] = byteCharacters.charCodeAt(i);
		}

		const byteArray = new Uint8Array(byteNumbers);
		const blob = new Blob([byteArray], { type: contentType });

		// Создаем ссылку и скачиваем
		const url = window.URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = fileDownloadName + ".pdf"; // используем имя из JSON
		a.click();

		URL.revokeObjectURL(url);
	}


	async function preview() {
		const res = await downloadDocumentBody(id!);
		const resData = await res.data.text();
		const { fileContents } = JSON.parse(resData).result;

		// Декодируем base64 → Uint8Array
		const byteCharacters = atob(fileContents);
		const byteNumbers = new Array(byteCharacters.length);
		for (let i = 0; i < byteCharacters.length; i++) {
			byteNumbers[i] = byteCharacters.charCodeAt(i);
		}
		const byteArray = new Uint8Array(byteNumbers);
		const blob = new Blob([byteArray], { type: "application/pdf" });

		// Создаём ссылку на PDF
		const url = URL.createObjectURL(blob);
		setPreviewPdf(url);
	}


	async function removeBody() {
		if (!confirm("Удалить тело документа?")) return;
		await deleteDocumentBody(id!);
		setHasBody(false);
		alert("Тело удалено");
	}


	async function addProperty() {
		if (!title || (!id && !confirm("Сначала сохраните документ"))) return;

		const payload: DocumentProperty = {
			id: crypto.randomUUID(),
			documentId: id!,
			title: newProperty.title || "Новое свойство",
			type: newProperty.type!,
			order: newProperty.order || 1,
			isRequired: newProperty.isRequired || false,
			value: newProperty.value,
			availableOptions:
				newProperty.type === PropertyType.List
					? newProperty.availableOptions || []
					: undefined,
		};

		await createProperty(payload);
		setNewProperty({ type: PropertyType.String, order: 1, isRequired: false });
		load();
	}

	async function updateExistingProperty(prop: DocumentProperty) {
		await updateProperty(prop);
		load();
	}

	async function removeProperty(id: string) {
		if (confirm("Удалить свойство?")) {
			await deleteProperty(id);
			load();
		}
	}

	return (
		<div style={{ padding: 20 }}>
			<h2>{id ? "Edit Document" : "Create Document"}</h2>

			<div>
				<label>Title</label>
				<input value={title} onChange={e => setTitle(e.target.value)} />
			</div>

			<div>
				<label>Status</label>
				<input
					type="number"
					value={status}
					onChange={e => setStatus(Number(e.target.value))}
				/>
			</div>

			<button onClick={saveDocument}>💾 Save Document</button>

			<hr />
			<h3>Тело документа</h3>

			<input
				type="file"
				accept="application/pdf"
				onChange={e => setFile(e.target.files?.[0] || null)}
			/>

			{file && <div>📎 Выбран файл: {file.name}</div>}

			<div style={{ marginTop: 10 }}>
				<button onClick={upload}>📤 Загрузить тело</button>

				{hasBody && (
					<>
						{" "}
						<button onClick={download}>📥 Скачать</button>{" "}
						<button onClick={preview}>👁 Просмотр</button>{" "}
						<button onClick={removeBody}>🗑 Удалить</button>
					</>
				)}
			</div>


			<hr />
			<h3>📎 Properties</h3>

			{properties.length === 0 ? (
				<p>Нет свойств</p>
			) : (
				<ul>
					{properties.map(prop => (
						<li key={prop.id}>
							<b>{prop.title}</b> ({PropertyType[prop.type]}) – value:{" "}
							{JSON.stringify(prop.value)}
							<button
								onClick={() =>
									updateExistingProperty({
										...prop,
										value: prompt("Новое значение", String(prop.value)) || prop.value,
									})
								}
							>
								✏ Edit
							</button>
							<button onClick={() => removeProperty(prop.id ?? "")}>🗑 Delete</button>
						</li>
					))}
				</ul>
			)}

			<hr />
			<h3>➕ Добавить свойство</h3>
			<div>
				<label>Title</label>
				<input
					value={newProperty.title || ""}
					onChange={e => setNewProperty({ ...newProperty, title: e.target.value })}
				/>
			</div>

			<div>
				<label>Type</label>
				<select
					value={newProperty.type}
					onChange={e =>
						setNewProperty({ ...newProperty, type: Number(e.target.value) })
					}
				>
					{Object.values(PropertyType)
						.filter(v => typeof v === "number")
						.map(v => (
							<option key={v} value={v}>
								{PropertyType[v as PropertyType]}
							</option>
						))}
				</select>
			</div>

			<div>
				<label>Order</label>
				<input
					type="number"
					value={newProperty.order || 1}
					onChange={e =>
						setNewProperty({ ...newProperty, order: Number(e.target.value) })
					}
				/>
			</div>

			<div>
				<label>Required</label>
				<input
					type="checkbox"
					checked={newProperty.isRequired || false}
					onChange={e =>
						setNewProperty({ ...newProperty, isRequired: e.target.checked })
					}
				/>
			</div>

			{newProperty.type === PropertyType.List && (
				<div>
					<label>Available options (comma separated)</label>
					<input
						onChange={e =>
							setNewProperty({
								...newProperty,
								availableOptions: e.target.value.split(","),
							})
						}
					/>
				</div>
			)}

			<button onClick={addProperty}>➕ Add Property</button>

			{previewPdf && (
				<div style={{ marginTop: 20 }}>
					<h4>Предпросмотр PDF</h4>
					<div style={{ border: "1px solid #ccc", height: "600px" }}>
						<iframe
							src={previewPdf}
							width="100%"
							height="100%"
							style={{ border: "none" }}
						></iframe>
					</div>
					<button onClick={() => window.open(previewPdf!, "_blank")}>🔍 Открыть во весь экран</button>
					<button onClick={() => { URL.revokeObjectURL(previewPdf!); setPreviewPdf(null); }}>❌ Закрыть предпросмотр</button>
				</div>
			)}

		</div>
	);
}
