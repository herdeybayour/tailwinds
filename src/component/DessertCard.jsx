
    export default function DessertCard({
item,
cart,
addToCart,
decreaseQty,
setSelected
}){

const inCart = cart.find(
c=>c.id===item.id
)


return(

<div
className={`bg-white rounded-xl p-4 shadow-sm border
${inCart ? "border-orange-500" : "border-transparent"}
`}
>

<div className="relative">

<img
src={item.image}
onClick={()=>setSelected(item)}
className="h-44 w-full object-cover rounded-lg cursor-pointer"
/>

{/* BUTTON AREA */}

<div className="absolute -bottom-5 left-[50%] translate-x-[-50%]">

{!inCart ? (

<button
onClick={()=>addToCart(item)}
className="
bg-white
px-9 py-2
rounded-full
shadow-md
flex
items-center
gap-2
whitespace-nowrap
hover:bg-orange-50
transition
"
>

<img
src='/images/icon-add-to-cart.svg'
className="w-5 h-5"
/>

<span>
Add to Cart
</span>

</button>

):(

<div className="flex items-center gap-5 bg-orange-600 text-white px-5 py-2 rounded-full">

{/* MINUS BUTTON */}
<button
onClick={()=>decreaseQty(item.id)}
disabled={inCart?.qty === 0}
className={`text-lg ${
inCart?.qty === 0 ? "opacity-50 cursor-not-allowed" : ""
}`}
>
-
</button>

{/* QTY */}
<span>{inCart.qty}</span>

{/* PLUS BUTTON */}
<button
onClick={()=>addToCart(item)}
disabled={inCart?.qty === 10}
className={`text-lg ${
inCart?.qty === 10 ? "opacity-50 cursor-not-allowed" : ""
}`}
>
+
</button>

</div>

)}

</div>

</div>

<p className="text-sm text-gray-400 mt-8">
{item.category}
</p>

<h2 className="font-semibold">
{item.name}
</h2>

<p className="text-orange-600 font-bold mt-2">
${item.price}
</p>

</div>

)

}