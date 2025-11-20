import { NavLink, Outlet } from 'react-router-dom';

function Root() {
  return (
    <div id="main">
      <div id="menu">
        <nav>
          <NavLink to="/products" end>
            Products
          </NavLink>
          <NavLink to={'/sellers'} end>
            Sellers
          </NavLink>
        </nav>
      </div>
      <div id="main_page">
        <h2>This is my miraculous ProductsApp!</h2>
        <hr />
        <Outlet />
      </div>
    </div>
  );
}

export default Root;
