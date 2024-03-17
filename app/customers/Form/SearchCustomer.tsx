'use client'
import { Route_Customers } from '@/app/constants';
import { useRouter } from 'next/navigation';

function SearchCustomer() {
    const router = useRouter();

    const action = async (formData: FormData) => {
        const keyword = formData.get('keyword') as string;
        router.push(`/customers?searchCustomers=${keyword}`);
    }

    return (
        <form action={action} className='flex gap-4' onReset={() => router.replace(Route_Customers)}>
            <input
                name='keyword'
                minLength={1}
                maxLength={50}
                className=' border hover:border-blue-500 w-56 px-1 rounded m-2'
                required
                type='text'
                placeholder='Search Customer by Name' />
            <div className=''>
                <button
                    className='bg-blue-500 hover:bg-blue-700 text-white p-1 rounded m-2'
                    type='submit'>
                    Search
                </button>
                <button
                    className='bg-red-500 hover:bg-red-700 text-white p-1 rounded m-2'
                    type='reset'>
                    Clear
                </button>
            </div>
        </form>
    )
}

export default SearchCustomer;