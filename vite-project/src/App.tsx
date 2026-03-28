import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Products from "./pages/Products"

function App() {
  return (
    <BrowserRouter>
      <div className="p-6">

        <nav className="mb-6 border-b pb-4 space-x-4">
          <Link
            to="/"
            className="inline-block px-5 py-2 bg-gray-100 rounded-lg hover:bg-gray-200"
          >
            Dashboard
          </Link>

          <Link
            to="/products"
            className="inline-block px-5 py-2 bg-gray-100 rounded-lg hover:bg-gray-200"
          >
            Products
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
        </Routes>

      </div>
    </BrowserRouter>
  )
}

export default App