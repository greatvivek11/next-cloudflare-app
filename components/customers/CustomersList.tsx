import Loader from '@/components/ui/loader';
import { EditCustomer } from './Forms/EditCustomer';
import { GetCustomers } from './action';

const CustomersList = async ({ searchKeyword }: { searchKeyword?: string }) => {
  const customers = await GetCustomers(searchKeyword);
  return (
    <div className="flex cotainer justify-center">
      <Loader stopLoading={customers as []}>
        <table className="table-auto" about="customers">
          <thead>
            <tr>
              <th>CustomerId</th>
              <th>CompanyName</th>
              <th>ContactName</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {customers === undefined ? (
              <tr>
                <td>Error fetching customers!!</td>
              </tr>
            ) : customers?.length === 0 ? (
              <tr>
                <td>No customers</td>
              </tr>
            ) : (
              customers?.map(async (customer) => <EditCustomer key={customer.CustomerId} customer={customer} />)
            )}
          </tbody>
        </table>
      </Loader>
    </div>
  );
};

export default CustomersList;
