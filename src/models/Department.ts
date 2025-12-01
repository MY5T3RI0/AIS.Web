import { Company } from "./Company";
import { Employee } from "./Employee";

export interface Department {
	id: string;
	name: string;
	supervisor?: Employee;
	company?: Company;
	employees?: Employee[]; // только для просмотра
}

export interface CreateDepartmentRequest {
	name: string;
	companyId?: string; // если схема позволяет
}

export interface UpdateDepartmentRequest {
	id: string;
	name?: string;
	supervisorId?: string;
	companyId?: string;
}
