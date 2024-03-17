import { EditCustomer } from './Form/EditCustomer';
import { GetCustomers } from './action';

const CustomersList = async ({searchCustomers}: {searchCustomers?: string}) => {
    const customers = await GetCustomers(searchCustomers);

    return (
        <div className='flex cotainer justify-center'>
            <table className='table-auto' about="customers">
                <thead>
                    <tr>
                        <th>CustomerId</th>
                        <th>CompanyName</th>
                        <th>ContactName</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {customers?.map(async (customer) =>
                        <EditCustomer key={customer.CustomerId} customer={customer} />
                    )}
                    {customers?.length === 0 && <tr><td colSpan={12}>No customers</td></tr>}
                </tbody>
            </table>
        </div>
    )
}

export default CustomersList;

