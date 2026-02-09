import { featuresData } from "../../data/data";
import Card from "./Card";

const Features = () => {
  return (
    <section className="w-full py-20 border-b-[1px] border-b-black">
      <div className="flex flex-col gap-4 font-titleFont mb-14">
        <h3 className="text-[#ff014f]/70 text-sm uppercase font-light text-[#ff014f] tracking-wide">
          Features
        </h3>
        <h1 className="text-4xl md:text-5xl text-gray-300 font-bold capitalize">
          What I Do
        </h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-20">
        {featuresData.map((item) => (
          <Card item={item} key={item.id} />
        ))}
      </div>
    </section>
  );
};

export default Features;
