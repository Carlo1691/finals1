import { Outlet } from 'react-router-dom';

import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

const MainLayout = () => (
  <div className="min-h-screen d-flex flex-column">
    <Navbar />
    <div className="container-fluid flex-grow-1" style={{ paddingTop: '70px', paddingLeft: '15px', paddingRight: '15px' }}>
      <main>
        <Outlet />
      </main>
    </div>
    <Footer />
  </div>
);

export default MainLayout;

