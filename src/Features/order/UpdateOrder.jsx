import React from 'react'
import Button from "../../ui/Button"
import { useFetcher } from 'react-router-dom'
import { updateOrder } from '../../services/apiRestaurant';

const UpdateOrder = () => {
    const fetcher = useFetcher();
    // Form creates new navigation AWAY /but/ <fetcher.Form> not navigate AWAY 
    return (
        <fetcher.Form method='PATCH' className='text-right'>
            <Button type='primary'>Make priority</Button>
        </fetcher.Form>
    )
}

export default UpdateOrder;


// Power of re-validation / react router knows that data has changed result of this action _________ > 
export async function action({ report, params }) {
    const data = { priority: true };
    await updateOrder(params.orderId, data)

    return null;
}


// CAN Allow the user to update Some other information like :  Address / Phone Number : _________ >  Can play Around with
//  <fetcher.Form method='PATCH'