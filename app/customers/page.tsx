import { ErrorFallback } from '@/components/ui/error-fallback';
import SuspenseFallback from '@/components/ui/suspense-fallback';
import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import CustomersList from '../../components/customers/CustomersList';
import AddCustomerForm from '../../components/customers/Forms/AddCustomer';
import SearchCustomer from '../../components/customers/Forms/SearchCustomer';

export const runtime = 'edge';

const Customers = async ({ searchParams }: { searchParams: { [key: string]: string } }) => {
  return (
    <div className="flex flex-col container items-center p-4">
      <h2>Customers</h2>
      <ErrorBoundary fallback={ErrorFallback('Error searching customer!')}>
        <SearchCustomer />
      </ErrorBoundary>
      <ErrorBoundary fallback={ErrorFallback('Error adding customer!')}>
        <AddCustomerForm />
      </ErrorBoundary>
      <ErrorBoundary fallback={ErrorFallback('Error listing customers!')}>
        <Suspense fallback={SuspenseFallback('Loading Customers...')}>
          <CustomersList searchKeyword={searchParams.searchCustomers} />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
};

export default Customers;
