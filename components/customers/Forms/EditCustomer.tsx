'use client';
import { MdCheck, MdDelete, MdEdit } from 'react-icons/md';
import type { Customer } from '../Customer';
import { DeleteCustomer } from '../action';
import useCustomers from '../hooks/useCustomers';

export const EditCustomer = ({ customer }: { customer: Customer }) => {
  const { edit, setEdit, editCustomer, setEditCustomer, handleUpdateCustomer } = useCustomers(customer);

  return (
    <tr key={customer.CustomerId} className="text-center">
      <td>{customer.CustomerId}</td>
      <td>
        {edit.isEditMode && edit.CustomerId === customer.CustomerId ? (
          <input
            required
            name="CompanyName"
            minLength={1}
            maxLength={50}
            type="text"
            className="text-center border px-2 mx-2 rounded w-32 overflow-hidden whitespace-nowrap text-ellipsis"
            defaultValue={customer.CompanyName || ''}
            onChange={(e) => setEditCustomer({ ...editCustomer, CompanyName: e.target.value })}
          />
        ) : (
          <span>{customer.CompanyName}</span>
        )}
      </td>
      <td>
        {edit.isEditMode && edit.CustomerId === customer.CustomerId ? (
          <input
            required
            name="ContactName"
            minLength={1}
            maxLength={50}
            type="text"
            className="text-center border px-2 mx-2 rounded w-32 overflow-hidden whitespace-nowrap text-ellipsis"
            defaultValue={customer.ContactName || ''}
            onChange={(e) => setEditCustomer({ ...editCustomer, ContactName: e.target.value })}
          />
        ) : (
          <span>{customer.ContactName}</span>
        )}
      </td>
      <td className="flex justify-center align-center items-center gap-2">
        {edit.isEditMode && edit.CustomerId === customer.CustomerId ? (
          <MdCheck
            type="submit"
            size={20}
            className="align-center text-center"
            color="green"
            style={{ cursor: 'pointer' }}
            onClick={handleUpdateCustomer}
          />
        ) : (
          <MdEdit
            type="submit"
            size={20}
            className="align-center text-center"
            color="grey"
            style={{ cursor: 'pointer' }}
            onClick={() => setEdit({ isEditMode: true, CustomerId: customer.CustomerId })}
          />
        )}
        <MdDelete
          size={20}
          className="align-center text-center"
          color="red"
          style={{ cursor: 'pointer' }}
          onClick={() => DeleteCustomer(customer.CustomerId)}
        />
      </td>
    </tr>
  );
};
