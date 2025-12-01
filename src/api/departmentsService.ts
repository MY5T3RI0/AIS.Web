import { hrApi } from "./apiClient";
import { CreateDepartmentRequest, UpdateDepartmentRequest } from "../models/Department";

export async function getDepartments(page = 1, pageSize = 10) {
	const api = await hrApi();
	return (await api.get(`/api/departments?pageNumber=${page}&pageSize=${pageSize}`)).data;
}

export async function getDepartmentDetails(id: string) {
	const api = await hrApi();
	return (await api.get(`/api/departments/${id}`, { params: { entityId: id } })).data;
}

export async function createDepartment(data: CreateDepartmentRequest) {
	const api = await hrApi();
	return (await api.post(`/api/departments`, data)).data;
}

export async function updateDepartment(data: UpdateDepartmentRequest) {
	const api = await hrApi();
	return (await api.put(`/api/departments`, data)).data;
}

export async function deleteDepartment(id: string) {
	const api = await hrApi();
	return (await api.delete(`/api/departments`, { params: { entityId: id } })).data;
}
