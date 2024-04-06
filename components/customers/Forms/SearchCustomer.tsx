'use client';
import { Route_Customers } from '@/app/constants';
import { fetchingData } from '@/components/store/state';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAtom } from 'jotai';
import { useRouter } from 'next/navigation';
import { useFormStatus } from 'react-dom';

function SearchCustomer() {
  const router = useRouter();
  const [, setLoading] = useAtom(fetchingData);

  const action = async (formData: FormData) => {
    const keyword = formData.get('keyword') as string;
    router.push(`/customers?searchCustomers=${keyword}`);
    setLoading(true);
  };

  return (
    <form
      action={action}
      className="flex my-1 w-1/2 justify-between gap-4"
      onReset={() => {
        setLoading(true);
        router.replace(Route_Customers);
      }}
    >
      <Input
        name="keyword"
        className="w-full"
        minLength={1}
        maxLength={50}
        required
        type="text"
        placeholder="Search Customers by Name"
      />
      <div className="flex flex-row gap-2 justify-end">
        <SearchButton />
        <Button type="reset">Clear</Button>
      </div>
    </form>
  );
}

export default SearchCustomer;

export const SearchButton = () => {
  const [, setLoading] = useAtom(fetchingData);
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} onClick={() => setLoading(true)}>
      {pending ? 'Searching...' : 'Search'}
    </Button>
  );
};
