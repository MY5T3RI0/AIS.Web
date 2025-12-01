/// <reference types="vite/client" />

interface ImportMetaEnv {
	readonly VITE_DOCUMENTS_API: string
	readonly VITE_HR_API: string
	readonly VITE_OIDC_AUTHORITY: string
	readonly VITE_OIDC_CLIENT_ID: string
	readonly VITE_OIDC_REDIRECT_URI: string
}

interface ImportMeta {
	readonly env: ImportMetaEnv
}
