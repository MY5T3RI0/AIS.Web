import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AuthCallback from './pages/AuthCallback';
import { RequireAuth } from './auth/RequireAuth';
import DocumentsPage from './pages/document/DocumentsPage';
import DocumentDetailsPage from './pages/document/DocumentDetailsPage';
import DocumentEditPage from './pages/document/DocumentEditPage';
import DocumentCreatePage from './pages/document/DocumentCreatePage';
import CompaniesPage from './pages/company/CompaniesPage';
import CompanyDetailsPage from './pages/company/CompanyDetailsPage';
import CompanyEditPage from "./pages/company/CompanyEditPage";
import CompanyCreatePage from "./pages/company/CompanyCreatePage";
import DepartmentsPage from "./pages/department/DepartmentsPage";
import DepartmentDetailsPage from "./pages/department/DepartmentDetailsPage";
import DepartmentEditPage from "./pages/department/DepartmentEditPage";
import DepartmentCreatePage from './pages/department/DepartmentCreatePage';
import EmployeesPage from "./pages/employee/EmployeesPage";
import EmployeeDetailsPage from "./pages/employee/EmployeeDetailsPage";
import EmployeeEditPage from "./pages/employee/EmployeeEditPage";
import EmployeeCreatePage from './pages/employee/EmployeeCreatePage';

export default function App() {
	return (
		<div>
			<nav style={{ display: 'flex', gap: 20, padding: 20, background: '#eee' }}>
				<Link to="/">Home</Link>
				<Link to="/documents">Documents</Link>
				<Link to="/companies">Companies</Link>
				<Link to="/departments">Departments</Link>
				<Link to="/employees">Employees</Link>
			</nav>


			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/auth/callback" element={<AuthCallback />} />

				<Route path="/documents" element={<RequireAuth><DocumentsPage /></RequireAuth>} />
				<Route path="/documents/:id" element={<RequireAuth><DocumentDetailsPage /></RequireAuth>} />
				<Route path="/documents/:id/edit" element={<DocumentEditPage />} />
				<Route path="/documents/new" element={<DocumentCreatePage />} />

				<Route path="/companies" element={<RequireAuth><CompaniesPage /></RequireAuth>} />
				<Route path="/companies/:id" element={<RequireAuth><CompanyDetailsPage /></RequireAuth>} />
				<Route path="/companies/new" element={<CompanyCreatePage />} />
				<Route path="/companies/:id/edit" element={<CompanyEditPage />} />

				<Route path="/departments" element={<DepartmentsPage />} />
				<Route path="/departments/new" element={<DepartmentCreatePage />} />
				<Route path="/departments/:id" element={<DepartmentDetailsPage />} />
				<Route path="/departments/:id/edit" element={<DepartmentEditPage />} />

				<Route path="/employees" element={<EmployeesPage />} />
				<Route path="/employees/new" element={<EmployeeCreatePage />} />
				<Route path="/employees/:id" element={<EmployeeDetailsPage />} />
				<Route path="/employees/:id/edit" element={<EmployeeEditPage />} />
			</Routes>
		</div>
	);
}