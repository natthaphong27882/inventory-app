import { useState } from "react"
import { useInventory } from "../hooks/useInventory"

export default function Products() {
  const {
    products,
    addProduct,
    updateQuantity,
    deleteProduct
  } = useInventory()

  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [quantity, setQuantity] = useState("")
  const [search, setSearch] = useState("")

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleAdd = () => {
    if (!name || !price || !quantity) return

    const priceNum = Number(price)
    const qtyNum = Number(quantity)

    if (priceNum < 0 || qtyNum < 0) return

    addProduct(name, priceNum, qtyNum)

    setName("")
    setPrice("")
    setQuantity("")
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        Products
      </h1>

      {/* search */}
      <input
        className="border p-2 mb-4 w-full"
        placeholder="ค้นหาสินค้า..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {/* form */}
      <div className="grid grid-cols-4 gap-2 mb-4">

        <div>
          <label className="block text-sm">ชื่อสินค้า</label>
          <input
            className="border p-2 w-full"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm">ราคา</label>
          <input
            className="border p-2 w-full"
            type="number"
            min="0"
            placeholder="เช่น 500"
            value={price}
            onChange={e => setPrice(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm">จำนวนเริ่มต้น</label>
          <input
            className="border p-2 w-full"
            type="number"
            min="0"
            placeholder="เช่น 10"
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
          />
        </div>

        <div className="flex items-end">
          <button
            onClick={handleAdd}
            className="bg-blue-500 text-white px-4 py-2 rounded w-full"
          >
            เพิ่มสินค้า
          </button>
        </div>

      </div>

      {/* list */}
      <div className="grid gap-3">
        {filtered.map(p => (
          <div
            key={p.id}
            className={`p-4 border rounded flex justify-between ${
              p.quantity === 0 ? "bg-red-50" : "bg-white"
            }`}
          >

            <div>
              <h2 className="font-bold">{p.name}</h2>
              <p>ราคา: {p.price}</p>
              <p>จำนวน: {p.quantity}</p>

              {p.quantity === 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded ml-2">
                  สินค้าหมด
                </span>
              )}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => updateQuantity(p.id, 1)}
                className="bg-green-500 text-white px-2 rounded"
              >
                +
              </button>

              <button
                onClick={() => updateQuantity(p.id, -1)}
                className="bg-yellow-500 text-white px-2 rounded"
              >
                -
              </button>

              <button
                onClick={() => deleteProduct(p.id)}
                className="bg-red-500 text-white px-2 rounded"
              >
                ลบ
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  )
}