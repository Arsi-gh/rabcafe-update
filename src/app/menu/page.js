import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MenuNav from '@/components/MenuNav';
import { CategoryHeading, MenuItem } from '@/components/MenuItem';
import { InfoIcon } from '@/components/Icons';
import { menuData } from '@/data/menuData';

export const metadata = {
  title: 'رَّب کافه | منو',
};

export default function MenuPage() {
  return (
    <>
      <Header />

      <section className="flex flex-col gap-3 max-sm:gap-2">
        <MenuNav />

        <span className="p-3 max-xl:mt-4">
          <p className="text-center">
            <InfoIcon className="inline-block ml-2 text-xl" />
            ده درصد مالیات در قیمت محاسبه شده است
          </p>
        </span>

        {menuData.map((entry, index) =>
          entry.isCategory ? (
            <CategoryHeading
              key={`category-${entry.headerId}`}
              headerId={entry.headerId}
              name={entry.name}
              engName={entry.engName}
            />
          ) : (
            <MenuItem
              key={`item-${index}`}
              img={entry.img}
              name={entry.name}
              desc={entry.desc}
              price={entry.price}
              options={entry.options}
            />
          )
        )}
      </section>

      <Footer />
    </>
  );
}
