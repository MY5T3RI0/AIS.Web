import {
	UserManager,
	User,
	WebStorageStateStore
} from "oidc-client-ts";

import { oidcConfig } from "./authConfig";

class AuthService {
	private userManager = new UserManager({
		...oidcConfig,
		userStore: new WebStorageStateStore({ store: sessionStorage })
	});

	getUser(): Promise<User | null> {
		return this.userManager.getUser();
	}

	login() {
		return this.userManager.signinRedirect();
	}

	async handleCallback() {
		return await this.userManager.signinCallback();
	}

	logout() {
		return this.userManager.signoutRedirect();
	}
}

export const authService = new AuthService();
