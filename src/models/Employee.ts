export interface Employee {
	id: string;
	name: string;
	jobTitle?: string;
	departmentId?: string; // ссылка вместо объекта
}

export interface CreateEmployeeRequest {
	name: string;
	jobTitle?: string;
	departmentId?: string;
}

export interface UpdateEmployeeRequest {
	id: string;
	name?: string;
	jobTitle?: string;
	departmentId?: string;
}
