import { MdCheck } from 'react-icons/md';
import { UpdateCustomer } from '../customers/action';
import { Customer } from '../customers/model';
import { DeleteCookie, SetCookie } from '../customers/state';
import { Cookie_Customer, Cookie_EditCustomer } from '../constants';
import { cookies } from 'next/headers';

function CheckButton({CustomerId}: {CustomerId: number}) {
    const customer: Customer = JSON.parse(cookies().get(Cookie_Customer)?.value || "{}") as Customer;

    const action = async (formData: FormData) => {
        "use server"
        await SetCookie(Cookie_EditCustomer, JSON.stringify({CustomerId: CustomerId, isEditMode: false}));
        await DeleteCookie(Cookie_Customer);
        return await UpdateCustomer(formData);
    }
    return (
        <form action={action}>
            <input type="hidden" name="CustomerId" value={customer.CustomerId} />
            <input type="hidden" name="CompanyName" value={customer.CompanyName} />
            <input type="hidden" name="ContactName" value={customer.ContactName} />
            <button type='submit'>
                <MdCheck
                    type='submit'
                    size={20}
                    className='align-center text-center'
                    color='green'
                    style={{ cursor: 'pointer' }}
                />
            </button>
        </form>
    )
}

export default CheckButton