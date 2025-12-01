export enum PropertyType {
	String = 0,
	Numeric = 1,
	Boolean = 2,
	Date = 3,
	List = 4
}

export interface DocumentProperty {
	id?: string;
	title?: string;
	order: number;
	isRequired: boolean;
	type: PropertyType;
	value?: any;
	availableOptions?: string[];
	documentId: string;
}
