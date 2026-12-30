import React from 'react';
import OrdersList from './OrdersList';
import { getOrdersByUserId } from '@/lib/api/orders';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { connection } from 'next/server';
import { Order } from '@/lib/types/order';


const FirstOrder = async () => {
    await connection();
    const session = await auth.api.getSession({
        headers: await headers(),
    });

      const customerId = session?.user?.id;
      if(session?.user.role !== "customer"){
        return null;
      }
      const result:Order[] = await getOrdersByUserId(customerId as string);
    
     const orders = result;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-4 mt-6">
      

      <OrdersList orders={orders} />
    </div>
  );
};

export default FirstOrder;