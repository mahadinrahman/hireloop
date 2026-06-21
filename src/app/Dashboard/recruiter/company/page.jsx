
import { getUserSession } from '@/lib/core/session';
import CompanyProfile from './CompanyProfile';
import { getCompany } from '@/lib/api/company';

const CompanyPage = async() => {
    const user=await getUserSession();
    console.log('user', user);
    
    const company=await getCompany(user?.id);
    console.log('company', company);
    return (
        <div>
           <CompanyProfile recruiter={user} recruiterCompany={company}></CompanyProfile>
        </div>
    );
};

export default CompanyPage;