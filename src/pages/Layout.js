import { Outlet } from 'react-router-dom';
import NavBar from '../components/NavBar.js';

export default function Layout() {
  return (
    <>
      <NavBar name="Ariel Vargas" linkedInProfileURL= "https://www.linkedin.com/in/ariel08/"/>
      {/* Outlet is where child routes get rendered */}
      <Outlet />
    </>
  );
}