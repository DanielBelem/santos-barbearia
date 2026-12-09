import { Link } from 'react-router';

export function Logo() {
  return (
    <Link to="/#inicio">
      <img
        src="/images/santos_logo_transp.png"
        alt="Santos Barbearia"
        className="h-28 w-auto sm:h-33"
      />
    </Link>
  );
}
