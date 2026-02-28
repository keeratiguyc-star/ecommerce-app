import Banner from "@/components/banner";
import Image from "next/image";
import ProductCard from "@/components/productcard";
import { supabase } from "@/lib/supabaseClient";
import { Product } from "@/types/product";
import Link from "next/link";
export const dynamic = "force-dynamic";

async function getProducts(): Promise<Product[]> {
  const { data, error, status } = await supabase.from("products").select("*");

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

export default async function Home() {
  // ดึงข้อมูลจาก Supabase
  const products = await getProducts();

  const recommendedProducts = products.filter((product) => product.is_featured);

  const ea = products.length;

  const bagsproducts = products.filter((product) => product.category_id === 1);

  const accessoriesproducts = products.filter(
    (product) => product.category_id === 2,
  );

  const ceramicsproducts = products.filter(
    (product) => product.category_id === 3,
  );

  const fabricsproducts = products.filter(
    (product) => product.category_id === 4,
  );

  const souvenirsproducts = products.filter(
    (product) => product.category_id === 5,
  );

  return (
    <main>
      <Banner />

      <section
        id="about"
        className="container mx-auto px-4 py-12 border-t border-gray-200"
      >
        {/* กรอบลอยสีขาว */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* ข้อความ */}
            <div className="md:w-1/2 text-gray-700">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center md:text-left text-gray-800">
                เกี่ยวกับเรา
              </h2>
              <p className="text-justify leading-relaxed md:leading-loose">
                "สืบสานภูมิปัญญาไทย ยกระดับคุณค่าชุมชน สู่มาตรฐานสากล" ที่
                ThaiCraft Market เราเชื่อว่าสินค้า OTOP
                ไม่ใช่แค่ผลิตภัณฑ์ท้องถิ่น แต่คือการรวบรวม "หัวใจ" และ
                "ภูมิปัญญา" ที่สืบทอดกันมาหลายชั่วอายุคน
                เราก่อตั้งขึ้นด้วยความตั้งใจที่จะเป็นสะพานเชื่อมโยงระหว่าง
                "ช่างฝีมือในชุมชนที่ห่างไกล" กับ
                "ผู้บริโภคที่มองหาความประณีตและอัตลักษณ์"
                เราสร้างแพลตฟอร์มนี้ขึ้นมาเพื่อผลักดันให้สินค้าชุมชนไทยก้าวข้ามขีดจำกัดด้านสถานที่
                และยกระดับการนำเสนอให้มีความร่วมสมัย
                ตอบโจทย์ไลฟ์สไตล์ของคนรุ่นใหม่ในทุกรูปแบบ
              </p>
            </div>

            {/* รูปภาพ */}
            <div className="md:w-1/2 flex justify-center items-center py-5">
              <img
                src="/img/IMG_20260127_104249.jpg"
                alt="About Us"
                className="w-150 max-w-full md:max-w-md h-auto rounded-xl shadow-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="categories"
        className="container mx-auto px-4 py-16 border-t border-gray-200"
      >
        <h2 className="text-3xl font-bold mb-12 text-center text-gray-700">
          ผลิตภัณฑ์
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* แถว 1: สินค้าทั้งหมด */}
          <Link
            href="/category/products"
            className="group relative col-span-1 md:col-span-3 h-64 md:h-80 overflow-hidden rounded-2xl shadow-lg"
          >
            <Image
              src="/img/IMG_20260127_110214.jpg"
              alt="สินค้าทั้งหมด"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <h3 className="text-white text-3xl font-bold">สินค้าทั้งหมด</h3>
              <p className="text-gray-300 text-lg">(จำนวน {ea} ชิ้น)</p>
            </div>
          </Link>

          {/* แถว 2: กระเป๋า, เครื่องประดับ, เซรามิก */}
          <Link
            href="/category/bags"
            className="group relative h-52 overflow-hidden rounded-2xl shadow-lg"
          >
            <Image
              src="/img/7z1ba3.jpg"
              alt="กระเป๋า"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <h3 className="text-white text-xl font-semibold">กระเป๋า</h3>
              <p className="text-gray-300 text-lg">
                (จำนวน {bagsproducts.length} ชิ้น)
              </p>
            </div>
          </Link>

          <Link
            href="/category/accessories"
            className="group relative h-52 overflow-hidden rounded-2xl shadow-lg"
          >
            <Image
              src="/img/utgjf.jpg"
              alt="เครื่องประดับ"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <h3 className="text-white text-xl font-semibold">
                เครื่องประดับ
              </h3>
              <p className="text-gray-300 text-lg">
                (จำนวน {accessoriesproducts.length} ชิ้น)
              </p>
            </div>
          </Link>

          <Link
            href="/category/ceramics"
            className="group relative h-52 overflow-hidden rounded-2xl shadow-lg"
          >
            <Image
              src="/img/5e07c0e758393_M062-01.jpg"
              alt="เซรามิก"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <h3 className="text-white text-xl font-semibold">เซรามิก</h3>
              <p className="text-gray-300 text-lg">
                (จำนวน {ceramicsproducts.length} ชิ้น)
              </p>
            </div>
          </Link>

          {/* แถว 3: ผ้า, ของที่ระลึก */}
          <Link
            href="/category/fabrics"
            className="group relative h-52 md:col-span-1 overflow-hidden rounded-2xl shadow-lg"
          >
            <Image
              src="/img/cover1-15.jpg"
              alt="ผ้า"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <h3 className="text-white text-xl font-semibold">ผ้า</h3>
              <p className="text-gray-300 text-lg">
                (จำนวน {fabricsproducts.length} ชิ้น)
              </p>
            </div>
          </Link>

          <Link
            href="/category/souvenirs"
            className="group relative h-52 md:col-span-2 overflow-hidden rounded-2xl shadow-lg"
          >
            <Image
              src="/img/DSC_9428.jpg"
              alt="ของที่ระลึก"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <h3 className="text-white text-xl font-semibold">ของที่ระลึก</h3>
              <p className="text-gray-300 text-lg">
                (จำนวน {souvenirsproducts.length} ชิ้น)
              </p>
            </div>
          </Link>
        </div>
      </section>

      <section
        id="hot"
        className="container mx-auto px-4 py-12 border-t border-gray-200"
      >
        {/* กรอบลอยสีขาว */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          {/* Section Title */}
          <h2 className="text-3xl font-bold mb-12 text-center text-gray-700">
            สินค้าแนะนำ
          </h2>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {recommendedProducts.map((product) => (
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
    </main>
  );
}
