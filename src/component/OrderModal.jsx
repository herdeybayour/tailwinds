export default function OrderModal({cart,total,setCart,setShowModal}){

return(

<div className="fixed inset-0 bg-black/40 flex items-center justify-center">

<div className="
bg-white 
w-[95%]
sm:w-112.5
rounded-xl 
p-6
sm:p-8
">

<h2 className="text-2xl font-bold mb-6">

Order Confirmed

</h2>

{cart.map(item=>(

<div
key={item.id}
className="flex justify-between py-2"
>

<p>
{item.name} ({item.qty})
</p>

<p>
${(item.qty*item.price).toFixed(2)}
</p>

</div>

))}

<div className="flex justify-between font-bold mt-6">

<p>Total</p>

<p>${total}</p>

</div>

<button

onClick={()=>{
setCart([])
setShowModal(false)
}}

className="w-full mt-6 bg-orange-600 text-white py-3 rounded-full"
>

Start New Order

</button>

</div>

</div>

)

}