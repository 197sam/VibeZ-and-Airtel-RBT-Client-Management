import { Link as RouterLink, NavLink as RouterNavLink, Navigate as RouterNavigate, useLocation as useRouterLocation, useNavigate as useRouterNavigate, type LinkProps, type NavLinkProps, type NavigateProps, type To, type NavigateOptions } from 'react-router-dom';
import { forwardRef, useCallback } from 'react';
export { useParams, useSearchParams } from 'react-router-dom';
function prefix(to: To): To {
  if (typeof to === 'string') return to.startsWith('/') && !to.startsWith('//') && !/^\/airtel(?:\/|$)/.test(to) ? '/airtel' + to : to;
  return {...to, pathname: to.pathname ? prefix(to.pathname) as string : undefined};
}
export const Link = forwardRef<HTMLAnchorElement, LinkProps>((props, ref) => <RouterLink {...props} ref={ref} to={prefix(props.to)} />);
export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>((props, ref) => <RouterNavLink {...props} ref={ref} to={prefix(props.to)} />);
export function Navigate(props: NavigateProps) { return <RouterNavigate {...props} to={prefix(props.to)} />; }
export function useLocation() { const location = useRouterLocation(); return {...location, pathname: location.pathname.replace(/^\/airtel(?=\/|$)/, '') || '/'}; }
export function useNavigate() { const navigate = useRouterNavigate(); return useCallback((to: To | number, options?: NavigateOptions) => { if(typeof to === 'number') return navigate(to); return navigate(prefix(to),options); }, [navigate]); }
