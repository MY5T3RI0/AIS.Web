import { hrApi } from "./apiClient";
import { CreateEmployeeRequest, UpdateEmployeeRequest } from "../models/Employee";

export async function getEmployees(page = 1, pageSize = 10) {
	const api = await hrApi();
	return (await api.get(`/api/employees?pageNumber=${page}&pageSize=${pageSize}`)).data;
}

export async function getEmployeeDetails(id: string) {
	const api = await hrApi();
	return (await api.get(`/api/employees/${id}`, { params: { entityId: id } })).data;
}

export async function createEmployee(data: CreateEmployeeRequest) {
	const api = await hrApi();
	return (await api.post(`/api/employees`, data)).data;
}

export async function updateEmployee(data: UpdateEmployeeRequest) {
	const api = await hrApi();
	return (await api.put(`/api/employees`, data)).data;
}

export async function deleteEmployee(id: string) {
	const api = await hrApi();
	return (await api.delete(`/api/employees`, { params: { entityId: id } })).data;
}
