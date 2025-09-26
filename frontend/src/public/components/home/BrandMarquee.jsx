// import Marquee from "react-fast-marquee";



// export default function BrandMarquee() {


//     return (

//         <Marquee gradient={false} speed={50} className="bg-gray-100 py-4">
//             <span className="mx-6 font-medium text-pink-600">💎 Premium Silk</span>
//             <span className="mx-6 font-medium text-pink-600">🌸 Handwoven Collection</span>
//             <span className="mx-6 font-medium text-pink-600">🚚 Free Shipping</span>
//             <span className="mx-6 font-medium text-pink-600">🛍️ COD Available</span>
//         </Marquee>

//     );
// }


import Marquee from "react-fast-marquee";

export default function BrandMarquee() {
  const features = [
    { icon: "💎", text: "Premium Silk Collection", color: "text-rose-600" },
    { icon: "🌸", text: "Handwoven by Master Artisans", color: "text-pink-600" },
    { icon: "🚚", text: "Free Shipping Above ₹2000", color: "text-amber-600" },
    { icon: "🛍️", text: "Cash on Delivery Available", color: "text-purple-600" },
    { icon: "⭐", text: "4.9/5 Customer Rating", color: "text-green-600" },
    { icon: "🎨", text: "500+ Unique Designs", color: "text-blue-600" },
    { icon: "🏆", text: "Award Winning Quality", color: "text-orange-600" },
    { icon: "💝", text: "Perfect for Gifting", color: "text-rose-600" },
  ];

  return (
    <section className="py-6 bg-gradient-to-r from-rose-50 via-amber-50 to-rose-50 border-y border-rose-100">
      <Marquee 
        gradient={false} 
        speed={40}
        pauseOnHover={true}
        className="overflow-hidden"
      >
        {features.map((feature, idx) => (
          <div 
            key={idx}
            className="mx-8 flex items-center space-x-3 group cursor-pointer"
          >
            <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
              {feature.icon}
            </span>
            <span className={`font-semibold text-lg ${feature.color} group-hover:text-gray-800 transition-colors duration-300 whitespace-nowrap`}>
              {feature.text}
            </span>
            <div className="w-px h-8 bg-gradient-to-b from-transparent via-gray-300 to-transparent ml-8"></div>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
