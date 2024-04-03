import { useCallback, useEffect, useState } from 'react';
import { UpdateCustomer } from '../action';
import type { Customer } from '../model';

export type EditCustomerFlag = {
  isEditMode: boolean;
  CustomerId: number;
};

function useCustomers(customer: Customer) {
  const [edit, setEdit] = useState<EditCustomerFlag>({
    isEditMode: false,
    CustomerId: 0,
  });

  const [editCustomer, setEditCustomer] = useState<Customer>({
    CustomerId: customer.CustomerId,
    CompanyName: customer.CompanyName,
    ContactName: customer.ContactName,
  });

  const handleUpdateCustomer = useCallback(async () => {
    await UpdateCustomer(editCustomer);
    setEdit({ isEditMode: false, CustomerId: 0 });
  }, [editCustomer]);

  useEffect(() => {
    const handleKeyDown = async (e: { key: string }) => {
      if (e.key === 'Enter' && edit.isEditMode) {
        await handleUpdateCustomer();
      } else if (e.key === 'Escape' && edit.isEditMode) {
        setEdit({ isEditMode: false, CustomerId: 0 });
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleUpdateCustomer, edit]);

  return {
    edit,
    setEdit,
    editCustomer,
    setEditCustomer,
    handleUpdateCustomer,
  };
}

export default useCustomers;
