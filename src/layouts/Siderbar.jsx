import { Link } from "react-router-dom";

const Sidebar = ({ onSectionChange }) => {
  return (
    <div className="sidebar">
      <ul >
        <li >
          <Link className="text-black" onClick={() => onSectionChange('dashboard')}>Dashboard</Link>
        </li>
        <li>
          <Link  onClick={() => onSectionChange('analytics')}>Analytics</Link>
        </li>
        <li>
          <Link  onClick={() => onSectionChange('offers')}>Offers</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
