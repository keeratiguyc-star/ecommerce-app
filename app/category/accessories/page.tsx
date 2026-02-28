import ProductCard from "@/components/productcard"
import { supabase } from "@/lib/supabaseClient";
import { Product } from "@/types/product";

async function getProducts(): Promise<Product[]> {
  const { data, error, status } = await supabase.from("products").select("*").eq("category_id", 2);

  if (error) {
    console.error(
      "Error fetching products:",
      error.message,
      "Status:",
      status,
      error.details,
      error.hint,
    );
    return [];
  }

  console.log("Products fetched:", data);
  return data as Product[];
}

const products = async () => {

  const products = await getProducts();

  return (
    <section id="hot" className="container mx-auto px-4 py-12">
            {/* กรอบลอยสีขาว */}
            <div className="bg-white shadow-lg rounded-xl p-6">
              {/* Section Title */}
              <h2 className="text-3xl font-bold mb-12 text-center text-gray-700">เครื่องประดับ</h2>
    
              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="transform hover:scale-105 transition-transform duration-300"
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </div>
          </section>
  )
}
export default products