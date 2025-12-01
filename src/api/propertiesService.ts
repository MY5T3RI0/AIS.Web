import { documentsApi } from "./apiClient";
import {
	DocumentProperty,
	PropertyType
} from "../models/Property";

// Create
export async function createProperty(data: DocumentProperty) {
	switch (data.type) {
		case PropertyType.String:
			return (await documentsApi()).post("/api/properties/string", data);
		case PropertyType.Numeric:
			return (await documentsApi()).post("/api/properties/numeric", data);
		case PropertyType.Boolean:
			return (await documentsApi()).post("/api/properties/boolean", data);
		case PropertyType.Date:
			return (await documentsApi()).post("/api/properties/date", data);
		case PropertyType.List:
			return (await documentsApi()).post("/api/properties/list", data);
	}
}

// Update (PUT)
export async function updateProperty(data: DocumentProperty) {
	const api = await documentsApi();
	switch (data.type) {
		case PropertyType.String:
			return await api.put("/api/properties/string", data);
		case PropertyType.Numeric:
			return await api.put("/api/properties/numeric", data);
		case PropertyType.Boolean:
			return await api.put("/api/properties/boolean", data);
		case PropertyType.Date:
			return await api.put("/api/properties/date", data);
		case PropertyType.List:
			return await api.put("/api/properties/list", data);
	}
}

// Delete
export async function deleteProperty(id: string) {
	const api = await documentsApi();
	return api.delete(`/api/properties`, { params: { propertyId: id } });
}
