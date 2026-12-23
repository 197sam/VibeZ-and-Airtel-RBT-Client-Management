import { Link } from '../routing';
import { ArrowLeft, Mail } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Section } from '../components/ui/Section';
import { EMAIL_US } from '../config/navigation';
export function ForgotPasswordPage(){
  return <PageLayout title="Forgot Password"><Section surface="canvas"><div className="mx-auto max-w-md rounded-lg border border-slate-200 bg-white p-7">
    <Mail className="mb-4 text-[#e40000]" size={28}/>
    <h1 className="text-2xl font-semibold">Reset Password</h1>
    <p className="mt-3 text-sm text-slate-600">Contact your administrator for password recovery.</p>
    <a href={EMAIL_US} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-center rounded-md bg-[#e40000] px-4 py-3 text-sm font-semibold text-white hover:bg-[#c90000]">Email Us</a>
    <Link to="/login" className="mt-5 inline-flex items-center gap-2 text-sm text-[#e40000]"><ArrowLeft size={16}/>Back to Login</Link>
  </div></Section></PageLayout>
}
