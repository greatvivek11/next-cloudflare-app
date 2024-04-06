'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useFormStatus } from 'react-dom';
import useAddCustomer from '../hooks/useAddCustomer';

const AddCustomerForm = () => {
  const { formRef, action } = useAddCustomer();

  return (
    <form name="AddCustomerForm" ref={formRef} action={action} className="flex my-1 w-1/2 gap-4">
      <Input required type="text" id="CompanyName" placeholder="Enter Company Name" name="CompanyName" />
      <Input required type="text" id="ContactName" placeholder="Enter Contact Name" name="ContactName" />
      <Submit />
    </form>
  );
};

export default AddCustomerForm;

export const Submit = () => {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Adding...' : 'Add'}
    </Button>
  );
};
