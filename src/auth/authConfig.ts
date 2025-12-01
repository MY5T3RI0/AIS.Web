import { UserManagerSettings } from "oidc-client-ts";

export const oidcConfig: UserManagerSettings = {
	authority: "https://work.mysterio.ru:8081",
	client_id: "frontend_client",
	redirect_uri: "http://localhost:3000/auth/callback",
	post_logout_redirect_uri: "http://localhost:3000",
	response_type: "code",
	scope: "openid profile email hr-api documents-api",
	automaticSilentRenew: true,
	loadUserInfo: true,

	metadata: {
		issuer: "https://work.mysterio.ru:8081",
		authorization_endpoint: "https://localhost:8081/connect/authorize",
		token_endpoint: "https://localhost:8081/connect/token",
		userinfo_endpoint: "https://localhost:8081/connect/userinfo",
		end_session_endpoint: "https://localhost:8081/connect/endsession",
		jwks_uri: "https://localhost:8081/.well-known/openid-keys"
	}
};
