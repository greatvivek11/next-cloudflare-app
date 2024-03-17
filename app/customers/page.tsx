import Link from 'next/link';
import CustomersList from './CustomersList';
import AddCustomerForm from './Form/AddCustomer';
import { Suspense } from 'react';
import { ErrorBoundary } from "react-error-boundary";
import { ErrorFallback } from '../ui/ErrorBoundary';
import SearchCustomer from './Form/SearchCustomer';

export const runtime = "edge";

const Customers = async ({ searchParams }: { searchParams: { [key: string]: string } }) => {
    return (
        <>
            <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 m-4 rounded float-right'><Link href={"/"}>Home</Link></button>
            <div className="flex flex-col items-center p-4">
                <h2>Customers</h2>
                <ErrorBoundary fallback={ErrorFallback("Error searching customer.")}>
                    <Suspense fallback={"...loading"}>
                        <SearchCustomer />
                    </Suspense>
                </ErrorBoundary>
                <ErrorBoundary fallback={ErrorFallback("Error adding customer.")}>
                    <Suspense fallback={"...loading"}>
                        <AddCustomerForm />
                    </Suspense>
                </ErrorBoundary>
                <ErrorBoundary fallback={ErrorFallback("Error listing customer.")}>
                    <Suspense fallback={"...loading"}>
                        <CustomersList searchCustomers={searchParams["searchCustomers"]} />
                    </Suspense>
                </ErrorBoundary>
            </div>
        </>
    )
}

export default Customers