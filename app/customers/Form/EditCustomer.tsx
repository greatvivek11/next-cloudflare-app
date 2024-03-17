import { Cookie_EditCustomer } from "@/app/constants";
import CheckButton from "@/app/ui/CheckButton";
import DeleteButton from "@/app/ui/DeleteButton";
import EditButton from "@/app/ui/EditButton";
import { Customer } from "../model";
import { GetCookie } from "../state";
import UpdateCustomerDetails from "./UpdateCustomerDetails";

export const EditCustomer = async ({ customer }: { customer: Customer }) => {
    const edit = await GetCookie(Cookie_EditCustomer);

    return (
        <tr key={customer.CustomerId} className='text-center'>
            <td>{customer.CustomerId}</td>
            <td>
                {edit.isEditMode && parseInt(edit.CustomerId) === customer.CustomerId
                    ? <UpdateCustomerDetails customer={customer} type="CompanyName" />
                    : <span>{customer.CompanyName}</span>
                }
            </td>
            <td>
                {edit.isEditMode && parseInt(edit.CustomerId) === customer.CustomerId
                    ? <UpdateCustomerDetails customer={customer} type="ContactName" />
                    : <span>{customer.ContactName}</span>
                }
            </td>
            <td className='flex justify-center align-center items-center gap-2'>
                {edit.isEditMode && parseInt(edit.CustomerId) === customer.CustomerId
                    ? <CheckButton CustomerId={customer.CustomerId} />
                    : <EditButton CustomerId={customer.CustomerId} />
                }
                <DeleteButton CustomerId={customer.CustomerId} />
            </td>
        </tr>
    )
}
