import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="container text-center py-10">
    <div className="card mx-auto max-w-2xl">
      <div className="card-body">
        <i className="bi bi-search text-5xl text-campus-green mb-3" />
        <h2>Page Not Found</h2>
        <p className="text-muted">The page you are looking for does not exist.</p>
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  </div>
);

export default NotFoundPage;

