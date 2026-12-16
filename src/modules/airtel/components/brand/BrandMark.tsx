import React from 'react';
interface BrandMarkProps { variant?: 'light'|'dark'; showFullTitle?: boolean }
// User-supplied Airtel artwork.
export const BrandMark: React.FC<BrandMarkProps> = ({variant='light',showFullTitle=true}) => (
  <span className="ccm-brand inline-flex min-w-0 items-center gap-3">
    <img src={`${import.meta.env.BASE_URL}images/airtel-logo.png`} alt="Airtel" className="ccm-brand-logo" width={44} height={48} />
    {showFullTitle && <span className={`ccm-brand-title border-l pl-3 text-xs font-semibold leading-tight ${variant==='dark'?'text-white':'text-[#262626]'}`}>RBT Client Management</span>}
  </span>
);
