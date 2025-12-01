import { documentsApi } from "./apiClient";
import { CreateDocumentRequest, UpdateDocumentRequest } from "../models/Document";

export async function getDocuments(page = 1, pageSize = 10) {
	const api = await documentsApi();
	return (await api.get("/api/documents", { params: { pageNumber: page, pageSize } })).data;
}

export async function getDocumentDetails(id: string) {
	const api = await documentsApi();
	return (await api.get(`/api/documents/${id}`, { params: { entityId: id } })).data;
}

export async function createDocument(data: CreateDocumentRequest) {
	const api = await documentsApi();
	return (await api.post("/api/documents", data)).data;
}

export async function updateDocument(data: UpdateDocumentRequest) {
	const api = await documentsApi();
	return (await api.put("/api/documents", data)).data;
}

export async function deleteDocument(id: string) {
	const api = await documentsApi();
	return (await api.delete("/api/documents", { params: { documentId: id } })).data;
}

// Получение файла тела документа
export async function downloadDocumentBody(documentId: string) {
	const api = await documentsApi();
	return await api.get(`/api/documents/bodies/${documentId}`, { responseType: "blob", params: { documentId: documentId } });
}

// Создание тела документа
export async function uploadDocumentBody(documentId: string, file: File) {
	const api = await documentsApi();
	const formData = new FormData();
	formData.append("documentId", documentId);
	formData.append("file", file);
	return await api.post(
		`/api/documents/bodies/${documentId}`,
		formData,
		{
			params: { documentId }, // <-- В query строку
			headers: { "Content-Type": "multipart/form-data" }
		}
	);
}

// Удаление тела
export async function deleteDocumentBody(documentId: string) {
	const api = await documentsApi();
	return await api.delete(`/api/documents/bodies/${documentId}`, { params: { documentId: documentId } });
}

