'use client'
import { Cookie_Customer, Cookie_EditCustomer } from '@/app/constants';
import { UpdateCustomer } from '../action';
import { Customer } from '../model';
import { SetCookie } from '../state';

function UpdateCustomerDetails({ customer, type }: { customer: Customer, type: string }) {
    const keys = Object.keys(customer).filter((key) => key !== type);

    const action = async (formData: FormData) => {
        await SetCookie(Cookie_EditCustomer, JSON.stringify({CustomerId: customer.CustomerId, isEditMode: false}));
        return await UpdateCustomer(formData);
    }
    const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        await SetCookie(Cookie_Customer, JSON.stringify({...customer, [name]: value}));
    }

    return (
        <form action={action}>
            <input type="hidden" name="CustomerId" value={customer.CustomerId} />
            {keys.map((key) => (
                <input
                    key={key}
                    type="hidden"
                    name={key}
                    value={customer[key]}
                />
            ))}
            <input
                required
                name={type}
                minLength={1}
                maxLength={50}
                type="text"
                className="text-center border px-2 mx-2 rounded w-32"
                defaultValue={customer[type]}
                onChange={handleChange}
            />
        </form>
    )
}

export default UpdateCustomerDetails