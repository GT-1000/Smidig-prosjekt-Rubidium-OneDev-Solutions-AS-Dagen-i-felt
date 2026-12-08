import { House, CalendarDays, Archive, UserRound } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

export default function BottomNavigation() {
  return (
    <div className="app-shell">
      <Outlet />

      <nav className="bottom-navigation" aria-label="Hovednavigasjon">
        <NavLink to="/" end>
          <House size={23} aria-hidden="true" />
          <span>Arbeidsdag</span>
        </NavLink>

        <NavLink to="/kalender">
          <CalendarDays size={23} aria-hidden="true" />
          <span>Kalender</span>
        </NavLink>

        <NavLink to="/arkiv">
          <Archive size={23} aria-hidden="true" />
          <span>Arkiv</span>
        </NavLink>

        <NavLink to="/profil">
          <UserRound size={23} aria-hidden="true" />
          <span>Profil</span>
        </NavLink>
      </nav>
    </div>
  );
}
