import { hrApi as api, hrApi } from './apiClient';
import { Company, CreateCompanyRequest, UpdateCompanyRequest } from "../models/Company";

export async function getCompanies(page = 1, pageSize = 10) {
	const api = await hrApi();
	return (await api.get(`/api/companies?pageNumber=${page}&pageSize=${pageSize}`)).data;
}

export async function getCompanyDetails(id: string) {
	const api = await hrApi();
	return (await api.get(`/api/companies/${id}`, { params: { entityId: id } })).data;
}

export async function createCompany(data: CreateCompanyRequest) {
	// ❗ только name
	const api = await hrApi();
	return (await api.post(`/api/companies`, data)).data;
}

export async function updateCompany(data: UpdateCompanyRequest) {
	// ❗ полное обновление
	const api = await hrApi();
	return (await api.put(`/api/companies`, data)).data;
}

export async function deleteCompany(id: string) {
	const api = await hrApi();
	return (await api.delete(`/api/companies`, { params: { entityId: id } })).data;
}