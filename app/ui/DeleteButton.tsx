import { MdDelete } from 'react-icons/md'
import { DeleteCustomer } from '../customers/action'

function DeleteButton({ CustomerId }: { CustomerId: number }) {
    return (
        <form action={DeleteCustomer}>
            <input type="hidden" name="CustomerId" value={CustomerId} />
            <button type='submit'>
                <MdDelete
                    size={20}
                    className='align-center text-center'
                    color='red'
                    style={{ cursor: 'pointer' }}
                />
            </button>
        </form>
    )
}

export default DeleteButton