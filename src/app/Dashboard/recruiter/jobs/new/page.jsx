import { getUserSession } from '@/lib/core/session';
import PostJobForm from './PostJobForm';
import { getCompany } from '@/lib/api/company';

const JobsPage = async() =>{
    const user=await getUserSession();
        console.log('user', user);

    const company=await getCompany(user?.id);

    return (
        <div>
            <PostJobForm company={company}></PostJobForm>
        </div>
    );
};

export default JobsPage;