import { useNavigate } from "react-router-dom";
import DocumentForm from "../../api/components/document/DocumentForm";
import { createDocument } from "../../api/documentsService";
import { CreateDocumentRequest } from "../../models/Document";

export default function DocumentCreatePage() {
	const navigate = useNavigate();

	return (
		<DocumentForm
			mode="create"
			onSubmit={async (data) => {
				await createDocument(data as CreateDocumentRequest);
				navigate("/documents");
			}}
		/>
	);
}
