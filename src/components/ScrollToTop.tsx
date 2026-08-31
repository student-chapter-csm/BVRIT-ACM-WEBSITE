import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  // Only reset scroll when moving between sections (/events -> /team), not
  // within one (/events -> /events/griva). Otherwise closing an event would
  // throw you back to the top of the grid.
  const section = pathname.split('/')[1] ?? '';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [section]);

  return null;
};

export default ScrollToTop;