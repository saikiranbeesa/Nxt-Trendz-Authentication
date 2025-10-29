// Write your JS code here
import './index.css'

const Header = () => (
  <nav className="header-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
      alt="website logo"
      className="website-logo"
    />
    <div className="header-items">
      <ul className="nav-menu">
        <li className="nav-menu-item">Home</li>
        <li className="nav-menu-item">Products</li>
        <li className="nav-menu-item">Cart</li>
      </ul>
      <button className="logout-btn" type="button">
        Logout
      </button>
    </div>
  </nav>
)

export default Header
