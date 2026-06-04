export default function Cart({cart,total,setShowModal}){

return(

<div className="bg-white p-6 rounded-xl h-fit shadow">

<h2 className="text-2xl font-bold text-orange-600 mb-6">

Your Cart ({cart.length})

</h2>

{cart.length === 0 && (

<div className="flex flex-col items-center justify-center text-center mt-6">

<img
src="/images/illustration-empty-cart.svg"
alt="empty cart"
className="w-32 mb-4"
/>

<p className="text-gray-400 text-sm">
Your added items will appear here
</p>

</div>

)}

{cart.map(item=>(

<div
key={item.id}
className="flex justify-between border-b py-3"
>

<div>

<p className="font-medium">
{item.name}
</p>

<p className="text-sm text-gray-400">
{item.qty} x ${item.price}
</p>

</div>

<p className="font-semibold">
${(item.qty*item.price).toFixed(2)}
</p>

</div>

))}

{cart.length>0 &&(

<>

<div className="flex justify-between mt-6 font-bold">

<p>Order Total</p>

<p>${total}</p>

</div>

<button

onClick={()=>setShowModal(true)}

className="w-full mt-6 bg-orange-600 text-white py-3 rounded-full"
>

Confirm Order

</button>

</>

)}

</div>

)

}