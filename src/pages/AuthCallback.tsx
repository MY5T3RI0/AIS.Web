import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../auth/authService";

export default function AuthCallback() {
	const nav = useNavigate();

	useEffect(() => {
		authService.handleCallback().then(() => {
			nav("/");
		});
	}, []);

	return <div>Completing login…</div>;
}
