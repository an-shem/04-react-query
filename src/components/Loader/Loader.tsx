import { ClipLoader } from 'react-spinners';
import css from './Loader.module.css';

interface LoaderProps {
  message?: string;
  color?: string;
  size?: number;
}

function Loader({ message, color = '#2563eb', size = 40 }: LoaderProps) {
  return (
    <div className={css.loader} role="status" aria-label="Loading">
      <ClipLoader color={color} size={size} />
      {message && <p className={css.text}>{message}</p>}
    </div>
  );
}

export default Loader;
