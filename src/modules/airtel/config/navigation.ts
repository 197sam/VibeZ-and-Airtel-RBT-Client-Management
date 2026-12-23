export interface NavItem {label:string;to:string}
export const EMAIL_US = 'https://mail.google.com/mail/?view=cm&fs=1&to=vasuda.k%40krishil7.com&cc=konakandlasamantha%40gmail.com&su=Airtel%20Corporate%20RBT%20Enquiry';
export const primaryNavItems:NavItem[] = [{label:'Home',to:'/'}];
export const authNavItems:NavItem[] = [{label:'Login',to:'/login'}];
export const footerLegalLinks:NavItem[] = [
  {label:'Privacy Policy',to:'/privacy-policy'},
  {label:'Terms & Conditions',to:'/terms-and-conditions'},
];
