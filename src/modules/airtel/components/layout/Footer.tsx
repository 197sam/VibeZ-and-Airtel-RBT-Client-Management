import React from 'react';
import { Link } from '../../routing';
import { footerLegalLinks } from '../../config/navigation';
import { siteConfig } from '../../config/siteConfig';
import { BrandMark } from '../brand/BrandMark';
import { Container } from '../ui/Container';

export const Footer:React.FC<{className?:string}> = ({className=''}) => (
  <footer className={`border-t border-[#343434] bg-[#252525] text-white ${className}`}>
    <Container>
      <div className="py-9 sm:py-11">
        <div className="max-w-2xl">
          <Link to="/" aria-label="RBT Client Management Home" className="inline-flex items-center focus-visible:outline focus-visible:outline-white">
            <BrandMark variant="dark" />
          </Link>
          <p className="mt-4 max-w-[550px] text-sm leading-7 text-[#D4D9DE] sm:text-[15px]">
            {siteConfig.brand.description}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-4 border-t border-white/15 py-5 text-xs leading-relaxed text-[#D4D9DE] sm:flex-row sm:items-center sm:justify-between sm:text-sm">
        <p>© {new Date().getFullYear()} {siteConfig.legal.entityName}. All rights reserved.</p>
        <nav aria-label="Legal links" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {footerLegalLinks.map(item=><Link key={item.to} to={item.to} className="hover:text-white hover:underline focus-visible:outline focus-visible:outline-white">{item.label}</Link>)}
        </nav>
      </div>
    </Container>
  </footer>
);
