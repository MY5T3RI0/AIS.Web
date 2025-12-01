import { useEffect, useState } from "react";
import { authService } from "./authService";

export function RequireAuth({ children }: { children: JSX.Element }) {
	const [authorized, setAuthorized] = useState<boolean | null>(null);

	useEffect(() => {
		authService.getUser().then(user => {
			if (user && !user.expired) {
				setAuthorized(true);
			} else {
				authService.login();
			}
		});
	}, []);

	if (authorized === null) return <div>Loading...</div>;

	return children;
}
