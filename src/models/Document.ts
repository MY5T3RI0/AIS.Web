import { DocumentProperty } from "./Property";

export interface Document {
	id: string;
	title: string;
	status: number;
	haveBody?: boolean;
	properties?: DocumentProperty[];
}

export interface CreateDocumentRequest {
	title: string;
	status: number;
}

export interface UpdateDocumentRequest {
	id: string;
	title?: string;
	status?: number;
	haveBody?: boolean;
}

export enum DocumentStatus {
	Draft = 0,
	Published = 1,
	Archived = 2
}
