import { Link } from 'react-router-dom';

const UnauthorizedPage = () => (
  <div className="container text-center py-10">
    <div className="card mx-auto max-w-2xl">
      <div className="card-body">
        <i className="bi bi-shield-lock text-5xl text-campus-green mb-3" />
        <h2>Access Restricted</h2>
        <p className="text-muted">
          You do not have permission to view this module. Please contact the IT Super Admin if you
          believe this is a mistake.
        </p>
        <Link to="/" className="btn btn-primary">
          Return to Dashboard
        </Link>
      </div>
    </div>
  </div>
);

export default UnauthorizedPage;

