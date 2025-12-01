import { Employee } from "./Employee";
import { Department } from "./Department";

export interface Company {
	id: string;
	name: string;
	ceo?: Employee;
	departments?: Department[]; // только для view, НЕ для update
}

export interface CreateCompanyRequest {
	name: string;
}

export interface UpdateCompanyRequest {
	id: string;
	name?: string;
	ceoId?: string;
}
